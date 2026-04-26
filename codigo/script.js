// Envio do formulário para o backend Node.js
document.getElementById('contactForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const serviceType = document.getElementById('service-type').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !phone || !serviceType || !message) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }

    // Coleta checkboxes marcados
    const checkboxes = document.querySelectorAll('input[name="services"]:checked');
    const services = Array.from(checkboxes).map(cb => cb.value);

    const btn = document.querySelector('.submit-btn');
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    try {
        const response = await fetch('http://localhost:3000/api/contato', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone, 'service-type': serviceType, services, message })
        });

        const data = await response.json();

        if (data.success) {
            alert('✅ Solicitação enviada com sucesso! Entraremos em contato em até 24 horas.');
            document.getElementById('contactForm').reset();
        } else {
            alert('❌ Erro: ' + data.message);
        }
    } catch (error) {
        console.error('Erro na requisição:', error);
        alert('❌ Não foi possível conectar ao servidor. Verifique se o servidor está rodando.');
    } finally {
        btn.textContent = 'Enviar Solicitação';
        btn.disabled = false;
    }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({ top: targetElement.offsetTop - 80, behavior: 'smooth' });
        }
    });
});
