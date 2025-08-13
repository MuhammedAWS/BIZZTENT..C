// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Mobile menu toggle - only if elements exist
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
        });
    }

    // Close mobile menu when clicking on a nav link
    if (navLinksItems.length > 0) {
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks && hamburger) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        });
    }

    // Navbar scroll effect - only if navbar exists
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formObject);
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // Animate elements when they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .about-content, .contact-container > div');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial check for elements in view
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    // AI Assistant Functionality
    const aiAssistant = document.getElementById('ai-assistant');
    const chatToggle = document.getElementById('chat-toggle');
    const closeChat = document.getElementById('close-chat');
    const minimizeChat = document.getElementById('minimize-chat');
    const chatInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');
    const sendButton = document.getElementById('send-message');
    const typingIndicator = document.getElementById('typing-indicator');

    // Conversation state
    const conversationState = {
        waitingFor: 'greeting', // greeting, name, email, message
        userName: '',
        userEmail: '',
        userMessage: ''
    };

    // Start the conversation by asking for name
    setTimeout(() => {
        addMessage("Could I please get your name?", false);
        conversationState.waitingFor = 'name';
    }, 500);

    // Bot responses
    const botResponses = {
        greeting: "Hello! Welcome to Bizztent. We're happy to help you.\n\nTo get started, could I please get your name?",
        nameReceived: "Thanks, [NAME]! And what is the best email address to reach you at?",
        emailReceived: "Great. Now, please tell us a little about how we can help you.",
        finalResponse: "Perfect, thank you! We have received your message. A member of our team will contact you shortly. Have a great day!"
    };

    // Toggle chat window
    if (chatToggle && aiAssistant) {
        chatToggle.addEventListener('click', () => {
            aiAssistant.classList.toggle('active');
            if (aiAssistant.classList.contains('active')) {
                chatInput.focus();
            }
        });
    }

    // Close chat window
    if (closeChat) {
        closeChat.addEventListener('click', (e) => {
            e.stopPropagation();
            aiAssistant.classList.remove('active');
        });
    }

    // Minimize chat window
    if (minimizeChat) {
        minimizeChat.addEventListener('click', (e) => {
            e.stopPropagation();
            aiAssistant.classList.toggle('minimized');
        });
    }

    // Add message to chat
    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = isUser ? 
            '<i class="fas fa-user-tie"></i>' : 
            '<i class="fas fa-user-graduate" style="color: #4e9f3d;"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        if (!isUser) {
            const sender = document.createElement('div');
            sender.className = 'message-sender';
            sender.textContent = 'AI Assistant';
            content.appendChild(sender);
        }
        
        const text = document.createElement('div');
        text.className = 'message-text';
        // Replace newlines with <br> for proper line breaks
        text.innerHTML = message.replace(/\n/g, '<br>');
        
        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = getCurrentTime();
        
        content.appendChild(text);
        content.appendChild(time);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Get current time in HH:MM AM/PM format
    function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    }

    // Show typing indicator
    function showTypingIndicator() {
        typingIndicator.style.display = 'flex';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Hide typing indicator
    function hideTypingIndicator() {
        typingIndicator.style.display = 'none';
    }

    // Process user input
    async function processUserInput() {
        const userMessage = chatInput.value.trim();
        if (!userMessage) return;
        
        // Add user message to chat
        addMessage(userMessage, true);
        chatInput.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Simulate AI thinking (random delay between 500-1500ms)
        const thinkingTime = 500 + Math.random() * 1000;
        
        setTimeout(() => {
            hideTypingIndicator();
            
            switch(conversationState.waitingFor) {
                case 'name':
                    // Save user's name
                    conversationState.userName = userMessage;
                    // Ask for email
                    addMessage(botResponses.nameReceived.replace('[NAME]', userMessage), false);
                    conversationState.waitingFor = 'email';
                    break;
                    
                case 'email':
                    // Simple email validation
                    if (!userMessage.includes('@') || !userMessage.includes('.')) {
                        addMessage("Please enter a valid email address.", false);
                        return;
                    }
                    // Save user's email
                    conversationState.userEmail = userMessage;
                    // Ask for their message
                    addMessage(botResponses.emailReceived, false);
                    conversationState.waitingFor = 'message';
                    break;
                    
                case 'message':
                    // Save user's message
                    conversationState.userMessage = userMessage;
                    
                    // Combine thank you message with clickable WhatsApp number
                    const combinedMessage = `Thank you for your message! A team member will contact you shortly.\n\nFor immediate assistance, please message us on WhatsApp: <a href="https://wa.me/971508970559" class="whatsapp-link">+971 50 897 0559</a>\n\nWe typically respond within minutes during business hours.`;
                    
                    // Add the combined message
                    addMessage(combinedMessage, false);
                    
                    // Disable input after final message
                    chatInput.disabled = true;
                    chatInput.placeholder = 'Thank you for your message!';
                    
                    // Here you would typically send this data to your server
                    console.log('New lead:', {
                        name: conversationState.userName,
                        email: conversationState.userEmail,
                        message: conversationState.userMessage,
                        timestamp: new Date().toISOString()
                    });
                    
                    // Disable input after final message
                    chatInput.disabled = true;
                    chatInput.placeholder = 'Thank you for your message!';
                    
                    // Add restart button
                    setTimeout(() => {
                        const restartButton = document.createElement('button');
                        restartButton.textContent = 'Start New Conversation';
                        restartButton.className = 'restart-chat-btn';
                        restartButton.onclick = () => {
                            // Clear messages
                            chatMessages.innerHTML = '';
                            // Reset state
                            conversationState.waitingFor = 'greeting';
                            conversationState.userName = '';
                            conversationState.userEmail = '';
                            conversationState.userMessage = '';
                            // Re-enable input
                            chatInput.disabled = false;
                            chatInput.placeholder = 'Type your message...';
                            // Remove restart button
                            restartButton.remove();
                            // Start new conversation
                            addMessage("Hello! Welcome to Bizztent. We're happy to help you.", false);
                            setTimeout(() => {
                                addMessage("To get started, could I please get your name?", false);
                                conversationState.waitingFor = 'name';
                            }, 1000);
                        };
                        document.querySelector('.chat-input-container').appendChild(restartButton);
                    }, 1000);
                    break;
                    
                default:
                    // Shouldn't normally reach here
                    addMessage("I'm not sure how to respond to that. Let's start over.", false);
                    conversationState.waitingFor = 'greeting';
            }
            
        }, thinkingTime);
    }

    // Send message on button click
    if (sendButton) {
        sendButton.addEventListener('click', processUserInput);
    }

    // Send message on Enter key (but allow Shift+Enter for new lines)
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                processUserInput();
            }
        });
    }
    
    // Auto-resize textarea as user types
    if (chatInput) {
        chatInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    }

    // Preloader
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        // Hide preloader when page is fully loaded
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.style.overflow = 'auto';
        }, 1000);
    }

    // Add preloader styles if not already added
    if (!document.getElementById('preloader-styles')) {
        const preloaderStyles = document.createElement('style');
        preloaderStyles.id = 'preloader-styles';
        preloaderStyles.textContent = `
            .preloader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: #000;
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                transition: opacity 0.5s, visibility 0.5s;
            }
            
            .preloader .loader {
                width: 50px;
                height: 50px;
                border: 5px solid #f3f3f3;
                border-top: 5px solid #4e9f3d;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            /* Pagination Styles */
            .pagination {
                display: flex;
                justify-content: center;
                margin-top: 40px;
                gap: 10px;
            }
            
            .pagination a {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 40px;
                height: 40px;
                background: #1a1a1a;
                color: #fff;
                border: 1px solid #333;
                border-radius: 5px;
                text-decoration: none;
                transition: all 0.3s ease;
            }
            
            .pagination a:hover,
            .pagination a.active {
                background: #4e9f3d;
                border-color: #4e9f3d;
                color: #fff;
            }
            
            .pagination a.next {
                width: auto;
                padding: 0 20px;
            }
            
            .blog-card {
                display: block;
                transition: opacity 0.3s ease, transform 0.3s ease;
            }
            
            .blog-card.hidden {
                display: none;
            }
        `;
        document.head.appendChild(preloaderStyles);
    }
    
    // Blog Pagination Functionality
    const blogPagination = document.querySelector('.pagination');
    if (blogPagination) {
        const postsPerPage = 3; // Show 3 posts per page
        const blogCards = document.querySelectorAll('.blog-card');
        const totalPages = Math.ceil(blogCards.length / postsPerPage);
        let currentPage = 1;
        
        // Update pagination controls based on total pages
        const paginationContainer = document.querySelector('.pagination');
        if (paginationContainer) {
            // Clear existing pagination except the prev/next buttons
            const prevBtn = paginationContainer.querySelector('.prev') || document.createElement('a');
            const nextBtn = paginationContainer.querySelector('.next') || document.createElement('a');
            
            // Clear all pagination
            paginationContainer.innerHTML = '';
            
            // Add prev button if not first page
            prevBtn.className = 'prev';
            prevBtn.href = 'javascript:void(0);';
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i> Prev';
            paginationContainer.appendChild(prevBtn);
            
            // Add page numbers
            for (let i = 1; i <= totalPages; i++) {
                const pageLink = document.createElement('a');
                pageLink.href = 'javascript:void(0);';
                pageLink.textContent = i;
                if (i === 1) pageLink.classList.add('active');
                paginationContainer.appendChild(pageLink);
            }
            
            // Add next button if not last page
            nextBtn.className = 'next';
            nextBtn.href = 'javascript:void(0);';
            nextBtn.innerHTML = 'Next <i class="fas fa-chevron-right"></i>';
            paginationContainer.appendChild(nextBtn);
            
            // Hide next button if only one page
            if (totalPages <= 1) {
                nextBtn.style.display = 'none';
            }
        }
        
        // Function to update pagination
        function updatePagination() {
            // Update active page indicator
            const pageLinks = document.querySelectorAll('.pagination a');
            pageLinks.forEach(link => link.classList.remove('active'));
            const currentPageLink = Array.from(pageLinks).find(link => 
                parseInt(link.textContent) === currentPage
            );
            if (currentPageLink) currentPageLink.classList.add('active');
            
            // Show/hide blog cards based on current page
            blogCards.forEach((card, index) => {
                const startIndex = (currentPage - 1) * postsPerPage;
                const endIndex = startIndex + postsPerPage;
                if (index >= startIndex && index < endIndex) {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.remove('hidden'), 10);
                } else {
                    card.classList.add('hidden');
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
            
            // Update next/previous button states
            const prevBtn = document.querySelector('.pagination a:first-child');
            const nextBtn = document.querySelector('.pagination a.next');
            
            if (prevBtn && !prevBtn.classList.contains('prev')) {
                prevBtn = null;
            }
            
            if (prevBtn) {
                prevBtn.style.visibility = currentPage === 1 ? 'hidden' : 'visible';
            }
            if (nextBtn) {
                nextBtn.style.visibility = currentPage >= totalPages ? 'hidden' : 'visible';
            }
        }
        
        // Initialize pagination
        updatePagination();
        
        // Handle pagination clicks
        blogPagination.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.closest('a');
            if (!target) return;
            
            if (target.classList.contains('next')) {
                if (currentPage < totalPages) currentPage++;
            } else if (target.classList.contains('prev')) {
                if (currentPage > 1) currentPage--;
            } else {
                const pageNum = parseInt(target.textContent);
                if (!isNaN(pageNum)) currentPage = pageNum;
            }
            
            updatePagination();
            
            // Scroll to top of blog section
            const blogSection = document.querySelector('.blog-section');
            if (blogSection) {
                window.scrollTo({
                    top: blogSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }
});