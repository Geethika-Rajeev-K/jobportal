package com.kiwisoft.jobportal.websocket;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.stereotype.Controller;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import com.kiwisoft.jobportal.dto.ChatMessageDto;
import com.kiwisoft.jobportal.entity.ChatMessage;
import com.kiwisoft.jobportal.repository.ChatMessageRepository;

import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final ChatMessageRepository chatRepo;

    @MessageMapping("/send")
    public void sendMessage(
            ChatMessageDto dto) {

    	ChatMessage chat =
    	        new ChatMessage();

    	chat.setSenderEmail(
    	        dto.getSenderEmail());

    	chat.setReceiverEmail(
    	        dto.getReceiverEmail());

    	chat.setSenderName(
    	        dto.getSenderName());

    	chat.setMessage(
    	        dto.getMessage());

    	chatRepo.save(chat);

        messagingTemplate.convertAndSend(
                "/topic/chat/"
                        + dto.getReceiverEmail(),
                dto);

        messagingTemplate.convertAndSend(
                "/topic/chat/"
                        + dto.getSenderEmail(),
                dto);
    }
}