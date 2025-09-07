/**
 * Easy CityU - 学术资源管理平台
 * 语言模块 - 处理网站的多语言支持
 * 版本: 1.0.0
 * 日期: 2025/09/07
 */

// 立即执行函数表达式(IIFE)创建独立作用域
(function() {
    'use strict';
    
    // 全局命名空间
    window.APP = window.APP || {};
    
    // 语言模块
    APP.Language = {
        // 语言类型
        ZH_CN: 'zh-CN', // 简体中文
        ZH_TW: 'zh-TW', // 繁体中文
        EN: 'en',       // 英文
        
        // 当前语言
        currentLanguage: 'zh-CN',
        
        // 本地存储键名
        storageKey: 'language',
        
        // 翻译数据
        translations: {
            // 简体中文
            'zh-CN': {
                // 导航
                'home': '首页',
                'resources': '资源浏览',
                'forum': '学生论坛',
                'about': '关于我们',
                
                // 英雄区域
                'hero_title': 'Easy CityU',
                'hero_subtitle': '城大学术资源管理平台',
                'hero_description': '轻松获取、分享和管理城市大学的学术资源',
                'search_placeholder': '搜索课程、资料、笔记...',
                'search_button': '搜索',
                'photo_search': '拍照搜索',
                
                // 筛选器
                'filter_degree': '学位',
                'filter_field': '专业领域',
                'filter_year': '年份',
                'filter_all': '全部',
                'filter_bachelor': '本科',
                'filter_master': '硕士',
                'filter_phd': '博士',
                'filter_cs': '计算机科学',
                'filter_business': '商学',
                'filter_engineering': '工程学',
                'filter_arts': '人文艺术',
                'filter_science': '自然科学',
                'filter_social': '社会科学',
                
                // 特色功能
                'features_title': '特色功能',
                'feature_search_title': '智能搜索',
                'feature_search_desc': '支持文本搜索和拍照搜索，快速找到所需资源',
                'feature_filter_title': '精细筛选',
                'feature_filter_desc': '按学位、专业、年份等多维度筛选，精准定位资源',
                'feature_upload_title': '资源共享',
                'feature_upload_desc': '上传笔记、作业、复习资料，与同学共享学习成果',
                'feature_forum_title': '学生论坛',
                'feature_forum_desc': '交流学习经验，讨论学术问题，建立学习社区',
                
                // 论坛
                'forum_title': '学生论坛',
                'forum_description': '分享经验，解答疑惑，共同进步',
                'forum_tab_upload': '上传资料',
                'forum_tab_recent': '最新帖子',
                'forum_tab_popular': '热门讨论',
                'latest_replies': '最新回复',
                'drag_drop_files': '拖拽文件到此处或点击上传',
                'select_files': '选择文件',
                'file_info': '文件信息',
                'course_name': '课程名称',
                'course_name_placeholder': '例如：CS3103 数据结构与算法',
                'file_type': '文件类型',
                'file_type_notes': '笔记',
                'file_type_assignment': '作业',
                'file_type_exam': '考试资料',
                'file_type_project': '项目报告',
                'file_type_other': '其他',
                'college': '学院',
                'college_cs': '计算机学院',
                'college_business': '商学院',
                'college_engineering': '工程学院',
                'college_science': '理学院',
                'college_humanities': '人文学院',
                'college_social': '社会科学学院',
                'college_law': '法学院',
                'college_other': '其他学院',
                'difficulty': '难度等级',
                'difficulty_beginner': '入门级',
                'difficulty_intermediate': '中级',
                'difficulty_advanced': '高级',
                'difficulty_expert': '专家级',
                'description': '描述',
                'description_placeholder': '请简要描述文件内容，帮助其他同学了解...',
                'tags': '标签',
                'tags_placeholder': '输入标签，用逗号分隔',
                'submit': '提交',
                'search_history': '搜索历史',
                'clear_history': '清除历史',
                'processing_image': '正在处理图像...',
                
                // 资源浏览
                'resources_title': '资源浏览',
                'resources_description': '浏览和下载学习资源',
                'sort_by': '排序方式',
                'sort_newest': '最新上传',
                'sort_popular': '最受欢迎',
                'sort_rating': '评分最高',
                'advanced_filter': '高级筛选',
                'filter_college': '学院',
                'filter_course_type': '课程类型',
                'filter_difficulty': '难度等级',
                'apply_filter': '应用筛选',
                'reset_filter': '重置筛选',
                
                // 关于我们
                'about_title': '关于我们',
                'about_description': '了解Easy CityU的使命和团队',
                'our_mission': '我们的使命',
                'mission_text': 'Easy CityU致力于为城市大学的学生提供一个便捷、高效的学术资源管理平台，帮助学生更好地获取、分享和管理学习资源，提高学习效率，促进学术交流。',
                'our_team': '我们的团队',
                'contact_us': '联系我们',
                'email': '电子邮件',
                'social_media': '社交媒体',
                
                // 页脚
                'footer_description': 'Easy CityU - 城大学术资源管理平台',
                'quick_links': '快速链接',
                'privacy_policy': '隐私政策',
                'terms_of_service': '服务条款',
                'faq': '常见问题',
                'copyright': '版权所有 © 2025 Easy CityU. 保留所有权利。',
                
                // 通用
                'loading': '加载中...',
                'view_more': '查看更多',
                'view_details': '查看详情',
                'download': '下载',
                'share': '分享',
                'like': '点赞',
                'comment': '评论',
                'views': '浏览',
                'likes': '点赞',
                'comments': '评论',
                'upload_time': '上传时间',
                'author': '作者',
                'rating': '评分',
                'submit_success': '提交成功',
                'submit_error': '提交失败',
                'network_error': '网络错误',
                'login_required': '需要登录',
                'login': '登录',
                'register': '注册',
                'logout': '退出',
                'profile': '个人资料',
                'settings': '设置',
                'language': '语言',
                'theme': '主题',
                'light_mode': '亮色模式',
                'dark_mode': '暗色模式',
                'system_theme': '跟随系统',
                'simplified_chinese': '简体中文',
                'traditional_chinese': '繁体中文',
                'english': '英文'
            },
            
            // 繁体中文
            'zh-TW': {
                // 導航
                'home': '首頁',
                'resources': '資源瀏覽',
                'forum': '學生論壇',
                'about': '關於我們',
                
                // 英雄區域
                'hero_title': 'Easy CityU',
                'hero_subtitle': '城大學術資源管理平台',
                'hero_description': '輕鬆獲取、分享和管理城市大學的學術資源',
                'search_placeholder': '搜索課程、資料、筆記...',
                'search_button': '搜索',
                'photo_search': '拍照搜索',
                
                // 篩選器
                'filter_degree': '學位',
                'filter_field': '專業領域',
                'filter_year': '年份',
                'filter_all': '全部',
                'filter_bachelor': '本科',
                'filter_master': '碩士',
                'filter_phd': '博士',
                'filter_cs': '計算機科學',
                'filter_business': '商學',
                'filter_engineering': '工程學',
                'filter_arts': '人文藝術',
                'filter_science': '自然科學',
                'filter_social': '社會科學',
                
                // 特色功能
                'features_title': '特色功能',
                'feature_search_title': '智能搜索',
                'feature_search_desc': '支持文本搜索和拍照搜索，快速找到所需資源',
                'feature_filter_title': '精細篩選',
                'feature_filter_desc': '按學位、專業、年份等多維度篩選，精準定位資源',
                'feature_upload_title': '資源共享',
                'feature_upload_desc': '上傳筆記、作業、複習資料，與同學共享學習成果',
                'feature_forum_title': '學生論壇',
                'feature_forum_desc': '交流學習經驗，討論學術問題，建立學習社區',
                
                // 論壇
                'forum_title': '學生論壇',
                'forum_description': '分享經驗，解答疑惑，共同進步',
                'forum_tab_upload': '上傳資料',
                'forum_tab_recent': '最新帖子',
                'forum_tab_popular': '熱門討論',
                'latest_replies': '最新回覆',
                'drag_drop_files': '拖拽文件到此處或點擊上傳',
                'select_files': '選擇文件',
                'file_info': '文件信息',
                'course_name': '課程名稱',
                'course_name_placeholder': '例如：CS3103 數據結構與算法',
                'file_type': '文件類型',
                'file_type_notes': '筆記',
                'file_type_assignment': '作業',
                'file_type_exam': '考試資料',
                'file_type_project': '項目報告',
                'file_type_other': '其他',
                'college': '學院',
                'college_cs': '計算機學院',
                'college_business': '商學院',
                'college_engineering': '工程學院',
                'college_science': '理學院',
                'college_humanities': '人文學院',
                'college_social': '社會科學學院',
                'college_law': '法學院',
                'college_other': '其他學院',
                'difficulty': '難度等級',
                'difficulty_beginner': '入門級',
                'difficulty_intermediate': '中級',
                'difficulty_advanced': '高級',
                'difficulty_expert': '專家級',
                'description': '描述',
                'description_placeholder': '請簡要描述文件內容，幫助其他同學了解...',
                'tags': '標籤',
                'tags_placeholder': '輸入標籤，用逗號分隔',
                'submit': '提交',
                'search_history': '搜索歷史',
                'clear_history': '清除歷史',
                'processing_image': '正在處理圖像...',
                
                // 資源瀏覽
                'resources_title': '資源瀏覽',
                'resources_description': '瀏覽和下載學習資源',
                'sort_by': '排序方式',
                'sort_newest': '最新上傳',
                'sort_popular': '最受歡迎',
                'sort_rating': '評分最高',
                'advanced_filter': '高級篩選',
                'filter_college': '學院',
                'filter_course_type': '課程類型',
                'filter_difficulty': '難度等級',
                'apply_filter': '應用篩選',
                'reset_filter': '重置篩選',
                
                // 關於我們
                'about_title': '關於我們',
                'about_description': '了解Easy CityU的使命和團隊',
                'our_mission': '我們的使命',
                'mission_text': 'Easy CityU致力於為城市大學的學生提供一個便捷、高效的學術資源管理平台，幫助學生更好地獲取、分享和管理學習資源，提高學習效率，促進學術交流。',
                'our_team': '我們的團隊',
                'contact_us': '聯繫我們',
                'email': '電子郵件',
                'social_media': '社交媒體',
                
                // 頁腳
                'footer_description': 'Easy CityU - 城大學術資源管理平台',
                'quick_links': '快速鏈接',
                'privacy_policy': '隱私政策',
                'terms_of_service': '服務條款',
                'faq': '常見問題',
                'copyright': '版權所有 © 2025 Easy CityU. 保留所有權利。',
                
                // 通用
                'loading': '加載中...',
                'view_more': '查看更多',
                'view_details': '查看詳情',
                'download': '下載',
                'share': '分享',
                'like': '點贊',
                'comment': '評論',
                'views': '瀏覽',
                'likes': '點贊',
                'comments': '評論',
                'upload_time': '上傳時間',
                'author': '作者',
                'rating': '評分',
                'submit_success': '提交成功',
                'submit_error': '提交失敗',
                'network_error': '網絡錯誤',
                'login_required': '需要登錄',
                'login': '登錄',
                'register': '註冊',
                'logout': '退出',
                'profile': '個人資料',
                'settings': '設置',
                'language': '語言',
                'theme': '主題',
                'light_mode': '亮色模式',
                'dark_mode': '暗色模式',
                'system_theme': '跟隨系統',
                'simplified_chinese': '簡體中文',
                'traditional_chinese': '繁體中文',
                'english': '英文'
            },
            
            // 英文
            'en': {
                // Navigation
                'home': 'Home',
                'resources': 'Resources',
                'forum': 'Forum',
                'about': 'About',
                
                // Hero Section
                'hero_title': 'Easy CityU',
                'hero_subtitle': 'CityU Academic Resource Platform',
                'hero_description': 'Easily access, share and manage academic resources at City University',
                'search_placeholder': 'Search courses, materials, notes...',
                'search_button': 'Search',
                'photo_search': 'Photo Search',
                
                // Filters
                'filter_degree': 'Degree',
                'filter_field': 'Field',
                'filter_year': 'Year',
                'filter_all': 'All',
                'filter_bachelor': 'Bachelor',
                'filter_master': 'Master',
                'filter_phd': 'PhD',
                'filter_cs': 'Computer Science',
                'filter_business': 'Business',
                'filter_engineering': 'Engineering',
                'filter_arts': 'Arts & Humanities',
                'filter_science': 'Natural Sciences',
                'filter_social': 'Social Sciences',
                
                // Features
                'features_title': 'Features',
                'feature_search_title': 'Smart Search',
                'feature_search_desc': 'Text and photo search to quickly find resources',
                'feature_filter_title': 'Precise Filtering',
                'feature_filter_desc': 'Filter by degree, field, year and more',
                'feature_upload_title': 'Resource Sharing',
                'feature_upload_desc': 'Share notes, assignments and study materials',
                'feature_forum_title': 'Student Forum',
                'feature_forum_desc': 'Discuss academic topics and build a learning community',
                
                // Forum
                'forum_title': 'Student Forum',
                'forum_description': 'Share experiences, ask questions, grow together',
                'forum_tab_upload': 'Upload',
                'forum_tab_recent': 'Recent Posts',
                'forum_tab_popular': 'Popular',
                'latest_replies': 'Latest Replies',
                'drag_drop_files': 'Drag and drop files here or click to upload',
                'select_files': 'Select Files',
                'file_info': 'File Information',
                'course_name': 'Course Name',
                'course_name_placeholder': 'e.g., CS3103 Data Structures and Algorithms',
                'file_type': 'File Type',
                'file_type_notes': 'Notes',
                'file_type_assignment': 'Assignment',
                'file_type_exam': 'Exam Materials',
                'file_type_project': 'Project Report',
                'file_type_other': 'Other',
                'college': 'College',
                'college_cs': 'College of Computer Science',
                'college_business': 'Business School',
                'college_engineering': 'College of Engineering',
                'college_science': 'College of Science',
                'college_humanities': 'College of Humanities',
                'college_social': 'College of Social Sciences',
                'college_law': 'School of Law',
                'college_other': 'Other Colleges',
                'difficulty': 'Difficulty Level',
                'difficulty_beginner': 'Beginner',
                'difficulty_intermediate': 'Intermediate',
                'difficulty_advanced': 'Advanced',
                'difficulty_expert': 'Expert',
                'description': 'Description',
                'description_placeholder': 'Briefly describe the content to help others understand...',
                'tags': 'Tags',
                'tags_placeholder': 'Enter tags, separated by commas',
                'submit': 'Submit',
                'search_history': 'Search History',
                'clear_history': 'Clear History',
                'processing_image': 'Processing image...',
                
                // Resources
                'resources_title': 'Resources',
                'resources_description': 'Browse and download learning resources',
                'sort_by': 'Sort by',
                'sort_newest': 'Newest',
                'sort_popular': 'Most Popular',
                'sort_rating': 'Highest Rated',
                'advanced_filter': 'Advanced Filter',
                'filter_college': 'College',
                'filter_course_type': 'Course Type',
                'filter_difficulty': 'Difficulty',
                'apply_filter': 'Apply Filter',
                'reset_filter': 'Reset',
                
                // About
                'about_title': 'About Us',
                'about_description': 'Learn about Easy CityU\'s mission and team',
                'our_mission': 'Our Mission',
                'mission_text': 'Easy CityU is dedicated to providing City University students with a convenient and efficient academic resource management platform, helping students better access, share and manage learning resources, improve learning efficiency, and promote academic exchange.',
                'our_team': 'Our Team',
                'contact_us': 'Contact Us',
                'email': 'Email',
                'social_media': 'Social Media',
                
                // Footer
                'footer_description': 'Easy CityU - CityU Academic Resource Platform',
                'quick_links': 'Quick Links',
                'privacy_policy': 'Privacy Policy',
                'terms_of_service': 'Terms of Service',
                'faq': 'FAQ',
                'copyright': 'Copyright © 2025 Easy CityU. All rights reserved.',
                
                // Common
                'loading': 'Loading...',
                'view_more': 'View More',
                'view_details': 'View Details',
                'download': 'Download',
                'share': 'Share',
                'like': 'Like',
                'comment': 'Comment',
                'views': 'Views',
                'likes': 'Likes',
                'comments': 'Comments',
                'upload_time': 'Upload Time',
                'author': 'Author',
                'rating': 'Rating',
                'submit_success': 'Submitted Successfully',
                'submit_error': 'Submission Failed',
                'network_error': 'Network Error',
                'login_required': 'Login Required',
                'login': 'Login',
                'register': 'Register',
                'logout': 'Logout',
                'profile': 'Profile',
                'settings': 'Settings',
                'language': 'Language',
                'theme': 'Theme',
                'light_mode': 'Light Mode',
                'dark_mode': 'Dark Mode',
                'system_theme': 'System Theme',
                'simplified_chinese': 'Simplified Chinese',
                'traditional_chinese': 'Traditional Chinese',
                'english': 'English'
            }
        },
        
        /**
         * 初始化语言模块
         */
        init: function() {
            // 从本地存储加载语言
            this.loadLanguage();
            
            // 绑定事件
            this.bindEvents();
            
            console.log('语言模块初始化完成');
        },
        
        /**
         * 绑定事件
         */
        bindEvents: function() {
            // 获取语言切换按钮
            const zhCNBtn = document.getElementById('langZhCN');
            const zhTWBtn = document.getElementById('langZhTW');
            const enBtn = document.getElementById('langEn');
            
            // 绑定点击事件
            if (zhCNBtn) {
                zhCNBtn.addEventListener('click', () => {
                    this.changeLanguage(this.ZH_CN);
                });
            }
            
            if (zhTWBtn) {
                zhTWBtn.addEventListener('click', () => {
                    this.changeLanguage(this.ZH_TW);
                });
            }
            
            if (enBtn) {
                enBtn.addEventListener('click', () => {
                    this.changeLanguage(this.EN);
                });
            }
        },
        
        /**
         * 加载语言
         */
        loadLanguage: function() {
            // 从本地存储获取语言
            let language = null;
            
            try {
                language = localStorage.getItem(this.storageKey);
            } catch (error) {
                console.error('从本地存储加载语言失败:', error);
            }
            
            // 如果没有保存的语言，使用浏览器语言
            if (!language) {
                language = this.getBrowserLanguage();
            }
            
            // 应用语言
            this.applyLanguage(language);
        },
        
        /**
         * 保存语言
         * @param {string} language - 语言类型
         */
        saveLanguage: function(language) {
            try {
                localStorage.setItem(this.storageKey, language);
            } catch (error) {
                console.error('保存语言到本地存储失败:', error);
            }
        },
        
        /**
         * 应用语言
         * @param {string} language - 语言类型
         */
        applyLanguage: function(language) {
            // 确保语言类型有效
            if (!this.translations[language]) {
                language = this.ZH_CN;
            }
            
            // 更新当前语言
            this.currentLanguage = language;
            
            // 更新文档语言
            document.documentElement.setAttribute('lang', language);
            
            // 更新语言切换按钮的活动状态
            this.updateLanguageButtonsState();
            
            // 更新页面上的文本
            this.updateTextElements();
            
            // 保存语言
            this.saveLanguage(language);
        },
        
        /**
         * 更改语言
         * @param {string} language - 语言类型
         */
        changeLanguage: function(language) {
            // 应用新语言
            this.applyLanguage(language);
        },
        
        /**
         * 更新语言切换按钮的活动状态
         */
        updateLanguageButtonsState: function() {
            // 获取语言切换按钮
            const zhCNBtn = document.getElementById('langZhCN');
            const zhTWBtn = document.getElementById('langZhTW');
            const enBtn = document.getElementById('langEn');
            
            // 移除所有按钮的活动状态
            if (zhCNBtn) zhCNBtn.classList.remove('active');
            if (zhTWBtn) zhTWBtn.classList.remove('active');
            if (enBtn) enBtn.classList.remove('active');
            
            // 添加当前语言按钮的活动状态
            switch (this.currentLanguage) {
                case this.ZH_CN:
                    if (zhCNBtn) zhCNBtn.classList.add('active');
                    break;
                case this.ZH_TW:
                    if (zhTWBtn) zhTWBtn.classList.add('active');
                    break;
                case this.EN:
                    if (enBtn) enBtn.classList.add('active');
                    break;
            }
        },
        
        /**
         * 更新页面上的文本元素
         */
        updateTextElements: function() {
            // 获取所有带有data-translate属性的元素
            const elements = document.querySelectorAll('[data-translate]');
            
            // 更新每个元素的文本
            elements.forEach(element => {
                const key = element.getAttribute('data-translate');
                const translation = this.getTranslation(key);
                
                if (translation) {
                    // 如果元素是输入框或文本区域，更新placeholder
                    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                        if (element.getAttribute('placeholder')) {
                            element.setAttribute('placeholder', translation);
                        } else {
                            element.value = translation;
                        }
                    } else {
                        element.textContent = translation;
                    }
                }
            });
            
            // 更新所有带有data-translate-title属性的元素的title属性
            const titleElements = document.querySelectorAll('[data-translate-title]');
            titleElements.forEach(element => {
                const key = element.getAttribute('data-translate-title');
                const translation = this.getTranslation(key);
                
                if (translation) {
                    element.setAttribute('title', translation);
                }
            });
            
            // 更新所有带有data-translate-aria-label属性的元素的aria-label属性
            const ariaLabelElements = document.querySelectorAll('[data-translate-aria-label]');
            ariaLabelElements.forEach(element => {
                const key = element.getAttribute('data-translate-aria-label');
                const translation = this.getTranslation(key);
                
                if (translation) {
                    element.setAttribute('aria-label', translation);
                }
            });
        },
        
        /**
         * 获取翻译
         * @param {string} key - 翻译键
         * @returns {string} - 翻译文本
         */
        getTranslation: function(key) {
            // 获取当前语言的翻译
            const translations = this.translations[this.currentLanguage];
            
            // 如果没有找到翻译，返回键名
            if (!translations || !translations[key]) {
                return key;
            }
            
            return translations[key];
        },
        
        /**
         * 翻译函数 - 为了兼容性提供的别名
         * @param {string} key - 翻译键
         * @returns {string} - 翻译文本
         */
        translate: function(key) {
            return this.getTranslation(key);
        },
        
        /**
         * 获取当前语言
         * @returns {string} - 当前语言代码
         */
        getCurrentLanguage: function() {
            return this.currentLanguage;
        },
        
        /**
         * 获取浏览器语言
         * @returns {string} - 语言类型
         */
        getBrowserLanguage: function() {
            // 获取浏览器语言
            const browserLanguage = navigator.language || navigator.userLanguage;
            
            // 根据浏览器语言返回对应的语言类型
            if (browserLanguage.startsWith('zh')) {
                if (browserLanguage === 'zh-TW' || browserLanguage === 'zh-HK') {
                    return this.ZH_TW;
                } else {
                    return this.ZH_CN;
                }
            } else if (browserLanguage.startsWith('en')) {
                return this.EN;
            }
            
            // 默认返回简体中文
            return this.ZH_CN;
        }
    };
})();