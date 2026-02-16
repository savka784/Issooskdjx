
document.getElementById('appointmentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    const messageDiv = document.getElementById('formMessage');
    
    try {
        const response = await fetch('/api/appointment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            messageDiv.className = 'form-message success';
            messageDiv.textContent = 'Спасибо! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.';
            document.getElementById('appointmentForm').reset();
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        messageDiv.className = 'form-message error';
        messageDiv.textContent = 'Произошла ошибка. Пожалуйста, попробуйте позже.';
    }
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
});

// Smooth scrolling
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
