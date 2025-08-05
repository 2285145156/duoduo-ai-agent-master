package com.eduhui.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.commons.codec.binary.Base64;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.beans.factory.annotation.Autowired;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class QwenVLService {

    private static final Logger logger = LoggerFactory.getLogger(QwenVLService.class);

    @Value("${dashscope.api.key}")
    private String apiKey;

    @Value("${dashscope.api.url}")
    private String apiUrl;

    @Value("${dashscope.model.name}")
    private String modelName;

    @Value("${dashscope.timeout.connect}")
    private int connectTimeout;

    @Value("${dashscope.timeout.request}")
    private int requestTimeout;

    @Value("${dashscope.http.success-code}")
    private int successCode;

    @Value("${ai.model.temperature}")
    private double temperature;

    @Value("${ai.model.top-p}")
    private double topP;

    @Value("${ai.model.presence-penalty}")
    private double presencePenalty;

    @Value("${ai.model.max-tokens}")
    private int maxTokens;

    @Value("${http.header.authorization}")
    private String authHeader;

    @Value("${http.header.bearer-prefix}")
    private String bearerPrefix;

    @Value("${http.header.content-type}")
    private String contentTypeHeader;

    @Value("${http.content-type.json}")
    private String jsonContentType;

    @Value("${error.message.api-key-missing}")
    private String apiKeyMissingMessage;

    @Value("${error.message.api-url-missing}")
    private String apiUrlMissingMessage;

    @Value("${error.message.api-call-failed}")
    private String apiCallFailedMessage;

    @Value("${error.message.api-response-parse-failed}")
    private String parseFailedMessage;

    @Value("${constant.percentage.multiplier}")
    private int percentageMultiplier;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private ResourceLoader resourceLoader;

    @Autowired
    private Environment environment;

    private HttpClient httpClient;

    public QwenVLService(@Value("${dashscope.timeout.connect}") int connectTimeout) {
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(connectTimeout))
                .build();
    }

    public String analyzeImageWithQuestion(MultipartFile imageFile, String subject) throws IOException, InterruptedException {
        logger.info("开始调用通义千问API，科目: {}, 文件大小: {} bytes", subject, imageFile.getSize());
        
        // 检查API配置
        validateApiConfig();
        
        try {
            // 将图片转换为Base64
            String base64Image = Base64.encodeBase64String(imageFile.getBytes());
            String imageDataUrl = "data:" + imageFile.getContentType() + ";base64," + base64Image;
            logger.debug("图片转换为Base64完成，长度: {}", base64Image.length());

            // 构建请求体
            Map<String, Object> requestBody = buildRequestBody(imageDataUrl, subject);

            // 发送请求
            String jsonBody = objectMapper.writeValueAsString(requestBody);
            logger.debug("请求体构建完成，准备发送API请求到: {}", apiUrl);
            
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(apiUrl))
                    .header(authHeader, bearerPrefix + apiKey)
                    .header(contentTypeHeader, jsonContentType)
                    .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
                    .timeout(Duration.ofSeconds(requestTimeout))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            logger.info("API响应状态码: {}", response.statusCode());
            
            if (response.statusCode() != successCode) {
                logger.error("API调用失败，状态码: {}, 响应: {}", response.statusCode(), response.body());
                throw new RuntimeException(apiCallFailedMessage + ": HTTP " + response.statusCode() + 
                    " - " + response.body());
            }

            logger.debug("API响应内容: {}", response.body());
            String result = parseResponse(response.body());
            logger.info("API调用成功，解析结果长度: {}", result.length());
            return result;
            
        } catch (Exception e) {
            logger.error("调用通义千问API时发生错误", e);
            throw new RuntimeException(apiCallFailedMessage + ": " + e.getMessage(), e);
        }
    }

    private void validateApiConfig() {
        if (apiKey == null || apiKey.trim().isEmpty()) {
            throw new RuntimeException(apiKeyMissingMessage);
        }
        
        if (apiUrl == null || apiUrl.trim().isEmpty()) {
            throw new RuntimeException(apiUrlMissingMessage);
        }
    }

    private Map<String, Object> buildRequestBody(String imageDataUrl, String subject) throws IOException {
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", modelName);
        
        // 构建消息
        Map<String, Object> userMessage = new HashMap<>();
        userMessage.put("role", "user");
        
        // 构建内容数组
        List<Map<String, Object>> content = List.of(
            Map.of("type", "image_url", "image_url", Map.of("url", imageDataUrl)),
            Map.of("type", "text", "text", buildPrompt(subject))
        );
        
        userMessage.put("content", content);
        requestBody.put("messages", List.of(userMessage));
        
        // 使用配置化的参数
        requestBody.put("temperature", temperature);
        requestBody.put("top_p", topP);
        requestBody.put("presence_penalty", presencePenalty);
        requestBody.put("max_tokens", maxTokens);

        return requestBody;
    }

    private String buildPrompt(String subject) throws IOException {
        String baseTemplate = loadTemplate("ai.prompt.base-template-path");
        String subjectSpecificPrompt = getSubjectSpecificPrompt(subject);
        
        return baseTemplate + subjectSpecificPrompt + loadTemplate("ai.prompt.default-template-path");
    }

    private String getSubjectSpecificPrompt(String subject) throws IOException {
        return switch (subject) {
            case "数学" -> loadTemplate("ai.prompt.math-template-path");
            case "语文" -> loadTemplate("ai.prompt.chinese-template-path");
            case "英语" -> loadTemplate("ai.prompt.english-template-path");
            case "物理" -> loadTemplate("ai.prompt.physics-template-path");
            case "化学" -> loadTemplate("ai.prompt.chemistry-template-path");
            case "生物" -> loadTemplate("ai.prompt.biology-template-path");
            case "道德与法治" -> loadTemplate("ai.prompt.politics-template-path");
            case "历史" -> loadTemplate("ai.prompt.history-template-path");
            case "其他" -> loadTemplate("ai.prompt.other-template-path");
            default -> loadTemplate("ai.prompt.default-template-path");
        };
    }

    private String loadTemplate(String propertyKey) throws IOException {
        try {
            String templatePath = environment.getProperty(propertyKey);
            if (templatePath == null) {
                logger.warn("模板路径配置未找到: {}", propertyKey);
                return "";
            }
            
            Resource resource = resourceLoader.getResource(templatePath);
            if (!resource.exists()) {
                logger.warn("模板文件不存在: {}", templatePath);
                return "";
            }
            
            return new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        } catch (Exception e) {
            logger.error("加载模板失败: {}", propertyKey, e);
            return "";
        }
    }

    private String parseResponse(String responseBody) throws IOException {
        JsonNode root = objectMapper.readTree(responseBody);
        JsonNode choices = root.get("choices");
        
        if (choices != null && choices.isArray() && choices.size() > 0) {
            JsonNode firstChoice = choices.get(0);
            JsonNode message = firstChoice.get("message");
            if (message != null) {
                JsonNode content = message.get("content");
                if (content != null) {
                    return content.asText();
                }
            }
        }
        
        throw new RuntimeException(parseFailedMessage + ": " + responseBody);
    }
} 