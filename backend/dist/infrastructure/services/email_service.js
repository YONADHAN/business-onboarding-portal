var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { injectable } from 'tsyringe';
import { config } from '../../shared/config/env.validation.js';
import nodemailer from 'nodemailer';
import chalk from 'chalk';
import { APP_NAME } from '../../shared/constants/constants.js';
import { VERIFICATION_MAIL_CONTENT } from '../../shared/constants/mail_content.js';
let EmailService = class EmailService {
    _transporter;
    constructor() {
        this._transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: config.nodemailer.email,
                pass: config.nodemailer.password,
            },
        });
    }
    async _sendMail(mailOptions) {
        const info = await this._transporter.sendMail(mailOptions);
        console.log(chalk.bgGreenBright.bold(`📧Email Sent:`), info.response);
    }
    async sendOtpEmail(to, subject, otp) {
        const mailOptions = {
            from: `"${APP_NAME}" <${config.nodemailer.email}>`,
            to,
            subject,
            html: VERIFICATION_MAIL_CONTENT(otp, APP_NAME),
        };
        await this._sendMail(mailOptions);
    }
    async generateOtp() {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        return otp;
    }
};
EmailService = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], EmailService);
export { EmailService };
//# sourceMappingURL=email_service.js.map