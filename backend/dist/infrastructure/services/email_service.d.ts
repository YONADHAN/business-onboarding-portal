import type { IEmailService } from '../../domain/services/email_service.interface.js';
export declare class EmailService implements IEmailService {
    private _transporter;
    constructor();
    private _sendMail;
    sendOtpEmail(to: string, subject: string, otp: string): Promise<void>;
    generateOtp(): Promise<string>;
}
//# sourceMappingURL=email_service.d.ts.map