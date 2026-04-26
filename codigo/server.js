const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// ============================================================
// CONFIGURAÇÃO DO E-MAIL
// Substitua os dados abaixo com as suas credenciais
// ============================================================
const EMAIL_REMETENTE = 'matheustecnico321@gmail.com'; // Gmail que VAI ENVIAR
const SENHA_APP = 'COLE_AQUI_SUA_SENHA_DE_APP';       // Senha de App do Gmail (ver instruções abaixo)
const EMAIL_DESTINO = 'tesla.electric.jf@gmail.com';  // Gmail que VAI RECEBER
// ============================================================

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: EMAIL_REMETENTE,
        pass: SENHA_APP
    }
});

// Rota para receber o formulário
app.post('/api/contato', async (req, res) => {
    const { name, email, phone, 'service-type': serviceType, services, message } = req.body;

    // Validação básica
    if (!name || !email || !phone || !serviceType || !message) {
        return res.status(400).json({ success: false, message: 'Campos obrigatórios não preenchidos.' });
    }

    // Serviços de interesse selecionados (pode ser array ou string)
    const servicosInteresse = Array.isArray(services)
        ? services.join(', ')
        : (services || 'Nenhum selecionado');

    // E-mail para o ADMINISTRADOR
    const adminMailOptions = {
        from: `"Site Tesla Electric" <${EMAIL_REMETENTE}>`,
        to: EMAIL_DESTINO,
        subject: `Nova solicitação de orçamento - ${name}`,
        html: `
            <h2 style="color:#e3b341;">Nova Solicitação de Orçamento</h2>
            <table style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse;width:100%">
                <tr><td style="padding:8px;font-weight:bold;">Nome:</td><td style="padding:8px;">${name}</td></tr>
                <tr style="background:#f5f5f5"><td style="padding:8px;font-weight:bold;">E-mail:</td><td style="padding:8px;">${email}</td></tr>
                <tr><td style="padding:8px;font-weight:bold;">Telefone:</td><td style="padding:8px;">${phone}</td></tr>
                <tr style="background:#f5f5f5"><td style="padding:8px;font-weight:bold;">Tipo de Serviço:</td><td style="padding:8px;">${serviceType}</td></tr>
                <tr><td style="padding:8px;font-weight:bold;">Serviços de Interesse:</td><td style="padding:8px;">${servicosInteresse}</td></tr>
                <tr style="background:#f5f5f5"><td style="padding:8px;font-weight:bold;">Mensagem:</td><td style="padding:8px;">${message}</td></tr>
            </table>
        `
    };

    // E-mail de CONFIRMAÇÃO para o cliente
    const clientMailOptions = {
        from: `"Tesla Electric" <${EMAIL_REMETENTE}>`,
        to: email,
        subject: 'Recebemos sua solicitação - Tesla Electric',
        html: `
            <h2 style="color:#e3b341;">Olá, ${name}!</h2>
            <p style="font-family:Arial,sans-serif;font-size:15px;">
                Recebemos sua solicitação de orçamento e entraremos em contato em até <strong>24 horas</strong>.
            </p>
            <p style="font-family:Arial,sans-serif;font-size:15px;">
                Caso precise falar conosco antes, ligue: <strong>(32) 98715-1772</strong> ou <strong>(32) 98800-5592</strong>.
            </p>
            <br>
            <p style="font-family:Arial,sans-serif;font-size:13px;color:#777;">
                Atenciosamente,<br><strong>Equipe Tesla Electric</strong>
            </p>
        `
    };

    try {
        await transporter.sendMail(adminMailOptions);
        console.log(`✅ E-mail enviado para ${EMAIL_DESTINO} - Solicitação de ${name}`);

        await transporter.sendMail(clientMailOptions);
        console.log(`✅ Confirmação enviada para ${email}`);

        res.status(200).json({ success: true, message: 'Solicitação enviada com sucesso!' });
    } catch (error) {
        console.error('❌ Erro ao enviar e-mail:', error);
        res.status(500).json({ success: false, message: 'Erro ao enviar mensagem. Tente novamente.' });
    }
});

// Rota de teste
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});