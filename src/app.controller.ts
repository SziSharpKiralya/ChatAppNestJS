import { Body, Controller, Get, Param, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { SendMessageDTO } from './dots/SendMessageDTO.dto.js';
import { LikeDTO } from './dots/LikeDTO.dto.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }

  @Get('/channel/:id')
  getChannel(@Param('id') channelId: string) {
    return this.appService.GetChannel(Number(channelId));
  }

  @Post('/channel/:id/send')
  sendMessageToChannel(
    @Param('id') channelId: string, 
    @Body() body: SendMessageDTO) {

      return this.appService.SendMessageToChannel(body.senderId, Number(channelId), body.content)
  }
  
  @Post('/messages/:id/like')
  likeMessage(
    @Param('id') messageId: string,
    @Body() body: LikeDTO
  ) {
    return this.appService.LikeMessage(Number(messageId), body.userId);
  }

  @Post('/messages/:id/unlike')
  unlikeMessage(
    @Param('id') messageId: string,
    @Body() body: LikeDTO
  ) {
    return this.appService.UnLikeMessage(Number(messageId), body.userId);
  }

}
