import { IsInt, IsString } from "class-validator"

export class SendMessageDTO {
    @IsInt()
    senderId: number
    @IsString()
    content: string
}