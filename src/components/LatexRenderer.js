import React, { useEffect, useRef } from 'react';
import renderMathInElement from 'katex/dist/contrib/auto-render';
import 'katex/dist/katex.min.css';
import { getUIConfig } from '../config';

// 获取配置
const uiConfig = getUIConfig();
const latexStyles = uiConfig.styles.latexRenderer;

// 🔧 修复：支持both content 和 text 属性
const LatexRenderer = ({ content, text, ...props }) => {
  const containerRef = useRef();
  
  // 🔧 优先使用 content，回退到 text
  const displayText = content || text || '';

  const preprocessLatex = (text) => {
    if (!text) return '';

    let processed = text;
    
    console.log('🔍 LatexRenderer 原始文本:', text);

    // HTML实体还原
    const textarea = document.createElement('textarea');
    textarea.innerHTML = processed;
    processed = textarea.value;
    
    console.log('🔧 HTML实体还原后:', processed);

    // 清理JSON/Markdown包裹
    processed = processed.split('```json').join('');
    processed = processed.split('```').join('');
    
    // 清理JSON开头和结尾
    if (processed.includes('{"') && processed.includes('"}')) {
      const startIndex = processed.indexOf('{"');
      const endIndex = processed.lastIndexOf('"}') + 2;
      if (startIndex >= 0 && endIndex > startIndex) {
        const jsonPart = processed.substring(startIndex, endIndex);
        try {
          const parsed = JSON.parse(jsonPart);
          if (parsed.question || parsed.answer || parsed.explanation) {
            processed = processed.replace(jsonPart, '');
          }
        } catch (e) {
          // 如果不是有效JSON，继续处理
        }
      }
    }

    // 清理Markdown语法残余
    processed = processed.split('**').join(''); 
    processed = processed.split('__').join(''); 
    processed = processed.split('*').join('');  
    processed = processed.split('_').join('');  
    processed = processed.split('~~').join(''); 
    
    // 处理转义字符
    processed = processed.split('\\\\n').join('\n');
    processed = processed.split('\\\\t').join('\t');
    processed = processed.split('\\\\"').join('"');
    processed = processed.split('\\n').join('\n');
    
    // 修复LaTeX命令的多重转义
    processed = processed.split('\\\\frac').join('\\frac');
    processed = processed.split('\\\\sqrt').join('\\sqrt');
    processed = processed.split('\\\\begin').join('\\begin');
    processed = processed.split('\\\\end').join('\\end');
    processed = processed.split('\\\\text').join('\\text');
    processed = processed.split('\\\\pm').join('\\pm');
    processed = processed.split('\\\\left').join('\\left');
    processed = processed.split('\\\\right').join('\\right');
    
    // 处理公式边界
    processed = processed.split('\\\\\\(').join('\\(');
    processed = processed.split('\\\\\\)').join('\\)');
    processed = processed.split('\\\\\\[').join('\\[');
    processed = processed.split('\\\\\\]').join('\\]');
    
    // 清理多余的反斜杠
    processed = processed.split('\\\\\\\\').join('\\\\');
    processed = processed.split('\\\\').join('\\');
    
    console.log('✨ LatexRenderer 最终处理结果:', processed);
    
    return processed;
  };

  useEffect(() => {
    if (containerRef.current && displayText) {
      try {
        const processedText = preprocessLatex(displayText);
        
        // 🔧 添加调试信息
        console.log('🎯 LatexRenderer 渲染文本:', {
          original: displayText,
          processed: processedText,
          length: processedText.length
        });
        
        // 先设置innerHTML，再调用renderMathInElement
        containerRef.current.innerHTML = processedText;
        
        // 使用KaTeX auto-render渲染数学公式
        renderMathInElement(containerRef.current, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true },
          ],
          throwOnError: false,
          strict: false,
          trust: true,
        });
        
        console.log('✅ KaTeX渲染完成');
        
      } catch (error) {
        console.error('❌ LaTeX渲染错误:', error);
        containerRef.current.textContent = displayText;
      }
    } else if (containerRef.current) {
      // 🔧 如果没有文本内容，显示提示信息
      containerRef.current.innerHTML = '<span style="color: #999; font-style: italic;">暂无内容</span>';
    }
  }, [displayText]);

  return (
    <div 
      ref={containerRef}
      className={latexStyles?.container || 'latex-renderer'}
      style={latexStyles?.styles || {}}
      {...props}
    />
  );
};

export default LatexRenderer;