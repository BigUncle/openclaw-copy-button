// ==UserScript==
// @name         OpenClaw Floating Copy Button
// @namespace    https://github.com/BigUncle
// @version      1.0.0
// @description  Add GitHub-style floating copy buttons to code blocks in OpenClaw
// @author       BigUncle
// @match        http://localhost:18789/*
// @match        http://192.168.1.110:18789/*
// @match        https://*.openclaw.ai/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=openclaw.ai
// @grant        GM_addStyle
// @grant        GM_notification
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/BigUncle/openclaw-copy-button/main/openclaw-copy-button.user.js
// @downloadURL  https://raw.githubusercontent.com/BigUncle/openclaw-copy-button/main/openclaw-copy-button.user.js
// ==/UserScript==

(function() {
    'use strict';

    // 添加样式
    GM_addStyle(`
        .oc-copy-button-wrapper {
            position: relative;
        }
        
        .oc-copy-button {
            position: absolute;
            top: 8px;
            right: 8px;
            width: 32px;
            height: 32px;
            padding: 6px;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid #d0d7de;
            border-radius: 6px;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.2s ease, background 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10;
        }
        
        .oc-copy-button:hover {
            background: #f6f8fa;
            opacity: 1 !important;
        }
        
        .oc-copy-button-wrapper:hover .oc-copy-button {
            opacity: 0.8;
        }
        
        .oc-copy-button svg {
            width: 16px;
            height: 16px;
            stroke: #24292f;
            fill: none;
            stroke-width: 1.5;
            stroke-linecap: round;
            stroke-linejoin: round;
        }
        
        .oc-copy-button .oc-copy-icon {
            display: block;
        }
        
        .oc-copy-button .oc-check-icon {
            display: none;
        }
        
        .oc-copy-button.copied {
            background: #2da44e;
            border-color: #2da44e;
        }
        
        .oc-copy-button.copied svg {
            stroke: white;
        }
        
        .oc-copy-button.copied .oc-copy-icon {
            display: none;
        }
        
        .oc-copy-button.copied .oc-check-icon {
            display: block;
        }
        
        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
            .oc-copy-button {
                background: rgba(36, 41, 47, 0.9);
                border-color: #424a53;
            }
            
            .oc-copy-button:hover {
                background: #2d333b;
            }
            
            .oc-copy-button svg {
                stroke: #f0f6fc;
            }
        }
        
        /* OpenClaw specific selectors */
        pre code, .code-block, .code-block-wrapper pre code {
            position: relative;
        }
    `);

    // SVG 图标
    const copyIcon = `<svg class="oc-copy-icon" viewBox="0 0 24 24">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>`;

    const checkIcon = `<svg class="oc-check-icon" viewBox="0 0 24 24">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>`;

    // 主函数：添加复制按钮
    function addCopyButtons() {
        // 查找所有代码块
        const codeBlocks = document.querySelectorAll('pre code, .code-block, .code-block-wrapper pre code');
        
        codeBlocks.forEach((codeBlock, index) => {
            // 如果已经处理过，跳过
            if (codeBlock.dataset.ocProcessed === 'true') return;
            
            // 标记为已处理
            codeBlock.dataset.ocProcessed = 'true';
            
            // 获取包装元素
            let wrapper = codeBlock.closest('.code-block-wrapper, .oc-copy-button-wrapper');
            let isNewWrapper = false;
            
            // 如果没有包装元素，创建一个
            if (!wrapper) {
                wrapper = document.createElement('div');
                wrapper.className = 'oc-copy-button-wrapper';
                codeBlock.parentNode.insertBefore(wrapper, codeBlock);
                wrapper.appendChild(codeBlock);
                isNewWrapper = true;
            } else if (!wrapper.classList.contains('oc-copy-button-wrapper')) {
                wrapper.classList.add('oc-copy-button-wrapper');
            }
            
            // 检查是否已有复制按钮
            if (wrapper.querySelector('.oc-copy-button')) return;
            
            // 创建复制按钮
            const button = document.createElement('button');
            button.className = 'oc-copy-button';
            button.type = 'button';
            button.title = 'Copy code';
            button.setAttribute('aria-label', 'Copy code');
            button.innerHTML = copyIcon + checkIcon;
            
            // 添加点击事件
            button.addEventListener('click', async (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const codeText = codeBlock.textContent;
                await copyToClipboard(codeText, button);
            });
            
            // 添加到包装元素
            wrapper.appendChild(button);
            
            // 如果是新创建的包装元素，添加一些样式
            if (isNewWrapper) {
                wrapper.style.position = 'relative';
                wrapper.style.marginTop = '1em';
                wrapper.style.marginBottom = '1em';
            }
        });
    }

    // 复制到剪贴板
    async function copyToClipboard(text, button) {
        try {
            // 尝试使用现代 Clipboard API
            await navigator.clipboard.writeText(text);
            showCopySuccess(button);
        } catch (err) {
            // 降级方案：使用 textarea
            try {
                const textarea = document.createElement('textarea');
                textarea.value = text;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showCopySuccess(button);
            } catch (fallbackErr) {
                showCopyError(button);
                console.error('Failed to copy:', fallbackErr);
            }
        }
    }

    // 显示复制成功状态
    function showCopySuccess(button) {
        button.classList.add('copied');
        button.title = 'Copied!';
        
        // 3秒后恢复原状
        setTimeout(() => {
            button.classList.remove('copied');
            button.title = 'Copy code';
        }, 3000);
        
        // 可选：显示通知
        if (typeof GM_notification === 'function') {
            GM_notification({
                text: 'Code copied to clipboard!',
                title: 'OpenClaw Copy Button',
                timeout: 2000
            });
        }
    }

    // 显示复制错误
    function showCopyError(button) {
        const originalTitle = button.title;
        button.title = 'Copy failed!';
        button.style.background = '#cf222e';
        
        setTimeout(() => {
            button.title = originalTitle;
            button.style.background = '';
        }, 3000);
    }

    // 初始运行
    addCopyButtons();
    
    // 监听 DOM 变化（应对动态加载的内容）
    const observer = new MutationObserver((mutations) => {
        let shouldRun = false;
        
        for (const mutation of mutations) {
            if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                shouldRun = true;
                break;
            }
        }
        
        if (shouldRun) {
            // 防抖处理
            clearTimeout(window.ocCopyButtonTimeout);
            window.ocCopyButtonTimeout = setTimeout(addCopyButtons, 300);
        }
    });
    
    // 开始观察
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
    
    // 监听路由变化（单页应用）
    let lastUrl = location.href;
    new MutationObserver(() => {
        const url = location.href;
        if (url !== lastUrl) {
            lastUrl = url;
            setTimeout(addCopyButtons, 1000); // 给页面一点时间加载
        }
    }).observe(document, { subtree: true, childList: true });
    
    // 导出到全局，方便调试
    window.OCopyButton = {
        addCopyButtons,
        version: '1.0.0'
    };
    
    console.log('OpenClaw Floating Copy Button loaded successfully!');
})();