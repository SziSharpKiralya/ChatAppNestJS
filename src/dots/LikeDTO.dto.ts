import { IsInt } from "class-validator"

export class LikeDTO {
    @IsInt()
    userId: number
}