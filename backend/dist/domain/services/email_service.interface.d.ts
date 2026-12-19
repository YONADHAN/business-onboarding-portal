export interface IEmailService {
    sendOtpEmail(to: string, subject: string, otp: string): Promise<void>;
    generateOtp(): Promise<string>;
}
//# sourceMappingURL=email_service.interface.d.ts.map