// ============================================================
// Número que vai RECEBER as mensagens no WhatsApp
// Formato: 55 (Brasil) + DDD + número, sem espaços ou símbolos
// ============================================================
const WHATSAPP_NUMERO = '5532987151772';

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name        = document.getElementById('name').value.trim();
    const email       = document.getElementById('email').value.trim();
    const phone       = document.getElementById('phone').value.trim();
    const serviceType = document.getElementById('service-type').value;
    const message     = document.getElementById('message').value.trim();

    if (!name || !email || !phone || !serviceType || !message) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }

    // Coleta checkboxes marcados
    const checkboxes = document.querySelectorAll('input[name="services"]:checked');
    const services = Array.from(checkboxes).map(cb => cb.value);
    const servicosTexto = services.length > 0 ? services.join(', ') : 'Nenhum selecionado';

    // Monta a mensagem formatada para o WhatsApp
    const mensagem = `
🔌 *Nova Solicitação de Orçamento - Tesla Electric*

👤 *Nome:* ${name}
📧 *E-mail:* ${email}
📱 *Telefone:* ${phone}
⚡ *Tipo de Serviço:* ${serviceType}
🔧 *Serviços de Interesse:* ${servicosTexto}

💬 *Mensagem:*
${message}
    `.trim();

    // Abre o WhatsApp com a mensagem já preenchida
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');

    // Limpa o formulário
    document.getElementById('contactForm').reset();
});

// ============================================================
// Smooth scrolling
// ============================================================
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
