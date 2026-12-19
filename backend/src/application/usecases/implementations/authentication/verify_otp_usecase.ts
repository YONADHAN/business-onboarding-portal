import { inject, injectable } from 'tsyringe';

import { CustomError } from '../../../../shared/error/customErrorHandler.js';

import {
  ERROR_MESSAGES,
  HTTP_STATUS_CODE,
} from "../../../../shared/constants/constants.js"
import type { IOtpRepository } from '../../../../domain/repositories/authentication/otp_repository.interface.js';

import type { IVerifyOtpUseCase } from '../../interfaces/authentication/verify_otp_interface.js';

import type {
  IVerifyOtpUseCaseRequestDTO,
  IVerifyOtpUseCaseResponseDTO,
} from "../../../dtos/authentication/verify_otp_dto.js"

import type { IVerifiedEmailRepository } from '../../../../domain/repositories/authentication/verified_email_repository.interface.js';
@injectable()
export class VerifyOtpUseCase
  implements IVerifyOtpUseCase
{
  constructor(
    @inject('IOtpRepository')
    private _otpRepository: IOtpRepository,

    @inject('IVerifiedEmailRepository')
    private _verifiedEmailRepository: IVerifiedEmailRepository,
  ) {}

  async execute({
    otp,
    email,
  }: IVerifyOtpUseCaseRequestDTO): Promise<IVerifyOtpUseCaseResponseDTO> {
    if (!otp.trim() || !email.trim()) {
      throw new CustomError(
        ERROR_MESSAGES.CREDENTIALS_NOT_SEND,
        HTTP_STATUS_CODE.BAD_REQUEST,
      );
    }

    const latestOtp =
      await this._otpRepository.findLatestOtp(email.toLowerCase());

    if (!latestOtp) {
      throw new CustomError(
        ERROR_MESSAGES.OTP_ABSENT,
        HTTP_STATUS_CODE.NOT_FOUND,
      );
    }

    const now = Date.now();

    const expiresAt = new Date(
      latestOtp.expiresAt,
    ).getTime();

    if (now > expiresAt) {
      throw new CustomError(
        ERROR_MESSAGES.OTP_EXPIRED,
        HTTP_STATUS_CODE.GONE,
      );
    }

    if (latestOtp.otp !== otp) {
      throw new CustomError(
        ERROR_MESSAGES.OTP_NOT_MATCH,
        HTTP_STATUS_CODE.CONFLICT,
      );
    }

   
    await this._verifiedEmailRepository.delete({
      email: email.toLowerCase(),
    });

  
    await this._verifiedEmailRepository.create({
      email: email.toLowerCase(),

      expiresAt: new Date(
        Date.now() + 10 * 60 * 1000,
      ),
    });

    
    await this._otpRepository.delete({
      email: email.toLowerCase(),
    });

    return {
      verified: true,
    };
  }
}