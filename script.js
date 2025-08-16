// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const submitBtn = document.querySelector('.submit-btn');
    
    // Form validation rules
    const validationRules = {
        firstName: {
            required: true,
            minLength: 2,
            pattern: /^[\u0600-\u06FFa-zA-Z\s]+$/,
            message: 'يجب أن يحتوي الاسم الأول على حروف فقط وأن يكون أكثر من حرفين'
        },
        lastName: {
            required: true,
            minLength: 2,
            pattern: /^[\u0600-\u06FFa-zA-Z\s]+$/,
            message: 'يجب أن يحتوي اسم العائلة على حروف فقط وأن يكون أكثر من حرفين'
        },
        age: {
            required: true,
            min: 18,
            max: 100,
            message: 'يجب أن يكون العمر بين 18 و 100 سنة'
        },
        phone: {
            required: true,
            pattern: /^[\+]?[0-9\-\s\(\)]{8,15}$/,
            message: 'يرجى إدخال رقم هاتف صحيح'
        },
        country: {
            required: true,
            message: 'يرجى اختيار الدولة'
        },
        city: {
            required: true,
            minLength: 2,
            pattern: /^[\u0600-\u06FFa-zA-Z\s]+$/,
            message: 'يجب أن تحتوي المدينة على حروف فقط وأن تكون أكثر من حرفين'
        }
    };

    // Add input event listeners for real-time validation
    Object.keys(validationRules).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            field.addEventListener('input', function() {
                validateField(fieldName, field.value);
            });
            
            field.addEventListener('blur', function() {
                validateField(fieldName, field.value);
            });
        }
    });

    // Validate individual field
    function validateField(fieldName, value) {
        const field = document.getElementById(fieldName);
        const rules = validationRules[fieldName];
        let isValid = true;
        let errorMessage = '';

        // Remove existing error styling
        field.classList.remove('error');
        removeErrorMessage(fieldName);

        // Required validation
        if (rules.required && (!value || value.trim() === '')) {
            isValid = false;
            errorMessage = 'هذا الحقل مطلوب';
        }
        // Pattern validation
        else if (rules.pattern && value && !rules.pattern.test(value)) {
            isValid = false;
            errorMessage = rules.message;
        }
        // Length validation
        else if (rules.minLength && value && value.trim().length < rules.minLength) {
            isValid = false;
            errorMessage = rules.message;
        }
        // Number validation
        else if (rules.min && value && (parseInt(value) < rules.min || parseInt(value) > rules.max)) {
            isValid = false;
            errorMessage = rules.message;
        }

        if (!isValid) {
            field.classList.add('error');
            showErrorMessage(fieldName, errorMessage);
        }

        return isValid;
    }

    // Show error message
    function showErrorMessage(fieldName, message) {
        const field = document.getElementById(fieldName);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#e53e3e';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '5px';
        field.parentNode.appendChild(errorDiv);
    }

    // Remove error message
    function removeErrorMessage(fieldName) {
        const field = document.getElementById(fieldName);
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }

    // Validate entire form
    function validateForm() {
        let isFormValid = true;
        
        Object.keys(validationRules).forEach(fieldName => {
            const field = document.getElementById(fieldName);
            if (field) {
                const fieldValid = validateField(fieldName, field.value);
                if (!fieldValid) {
                    isFormValid = false;
                }
            }
        });

        return isFormValid;
    }

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Show loading state
            submitBtn.textContent = 'جاري التسجيل...';
            submitBtn.disabled = true;
            
            // Simulate form submission delay
            setTimeout(() => {
                // Show success message
                showSuccessMessage();
                
                // Reset form
                form.reset();
                
                // Reset button
                submitBtn.textContent = 'سجل الآن 🎯';
                submitBtn.disabled = false;
                
                // Remove any error styling
                document.querySelectorAll('.error').forEach(field => {
                    field.classList.remove('error');
                });
                document.querySelectorAll('.error-message').forEach(error => {
                    error.remove();
                });
                
            }, 2000);
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });

    // Show success message
    function showSuccessMessage() {
        // Remove existing success message if any
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const successDiv = document.createElement('div');
        successDiv.className = 'success-message show';
        successDiv.innerHTML = `
            <h3>🎉 تم التسجيل بنجاح!</h3>
            <p>شكراً لك على التسجيل في القرعة. سيتم الإعلان عن الفائزين قريباً!</p>
            <p>لا تنس متابعة صفحتنا على فيسبوك للحصول على آخر التحديثات.</p>
        `;
        
        form.appendChild(successDiv);
        
        // Scroll to success message
        successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Auto-hide success message after 5 seconds
        setTimeout(() => {
            successDiv.classList.remove('show');
            setTimeout(() => {
                if (successDiv.parentNode) {
                    successDiv.remove();
                }
            }, 500);
        }, 5000);
    }

    // Add error styling to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        .form-group input.error,
        .form-group select.error {
            border-color: #e53e3e !important;
            box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1) !important;
        }
        
        .error-message {
            animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add floating animation to winners section
    const winnersSection = document.querySelector('.winners-section');
    if (winnersSection) {
        let isVisible = false;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !isVisible) {
                    isVisible = true;
                    entry.target.style.animation = 'fadeInUp 1s ease forwards';
                }
            });
        });
        
        observer.observe(winnersSection);
    }

    // Add CSS for fade in animation
    const fadeStyle = document.createElement('style');
    fadeStyle.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(fadeStyle);

    // Add click effect to follow button
    const followBtn = document.querySelector('.follow-btn');
    if (followBtn) {
        followBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = '50%';
            ripple.style.top = '50%';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.marginLeft = '-10px';
            ripple.style.marginTop = '-10px';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Show alert
            setTimeout(() => {
                alert('شكراً لاهتمامك! سيتم توجيهك إلى صفحة الفيسبوك.');
            }, 300);
        });
    }

    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});

