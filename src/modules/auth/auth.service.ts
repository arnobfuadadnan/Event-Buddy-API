import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import {
  AuthDto,
  ChangePasswordDto,
  ResetPasswordDto,
} from "@/modules/auth/dto";
import * as argon from "argon2";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { User } from "@/modules/user/entities/user.entity";
import { RefreshToken } from "@/modules/auth/interfaces";
import { UsersService } from "../user/user.service";

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async signIn(dto: AuthDto) {
    const user = await this.checkUserByEmail(dto.email as string);
    const role = user.role;
    await this.validateUser(user, dto.password as string);
    const { access_token, refresh_token, expires_in } = await this.signTokens(
      user,
    );
    return {
      access_token,
      refresh_token,
      expires_in,
      role,
    };
  }

  async signTokens(user: User): Promise<{
    access_token: string;
    refresh_token: string;
    expires_in: number;
  }> {
    const expires_in = Date.now() + 24 * 60 * 60;
    const accessPayload = {
      user_id: user.id,
      email: user.email,
      fullName: user?.fullName,
      role: user.role,
    };
    const refreshPayload = {
      user_id: user.id,
    };
    const bearerSecret = this.config.get("JWT_BEARER_SECRET");
    const refreshSecret = this.config.get("JWT_REFRESH_SECRET");

    //generate a bearer token
    const accessToken = await this.jwt.signAsync(accessPayload, {
      expiresIn: "15m",
      secret: bearerSecret,
    });

    //generate a refresh token
    const refreshToken = await this.jwt.signAsync(refreshPayload, {
      expiresIn: "1d",
      secret: refreshSecret,
    });
    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_in,
    };
  }


  async checkUserByEmail(email: string) {
    // find the user by email
    const user = await this.userService.findOneBy({where:{
      email
    }});
    // if user does not exist throw exception
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  /**
   * validate user against password
   * @date 2022-07-19
   * @param {any} user:UserDto
   * @param {any} password:string
   * @returns {boolean}
   */
  async validateUser(user: User, password: string) {


    // compare password
    const passwordMatches = await argon.verify(user.password, password);
    // if password incorrect throw exception
    if (!passwordMatches)
      throw new UnauthorizedException("Incorrect Credentials");
    
    return true;
  }
}
