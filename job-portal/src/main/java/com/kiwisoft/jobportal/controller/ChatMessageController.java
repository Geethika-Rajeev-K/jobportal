package com.kiwisoft.jobportal.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.entity.ChatMessage;
import com.kiwisoft.jobportal.repository.ChatMessageRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatMessageController {

    private final ChatMessageRepository chatRepo;

    @PostMapping
    public ChatMessage saveMessage(
            @RequestBody ChatMessage message) {

        return chatRepo.save(message);
    }

    @GetMapping
    public List<ChatMessage> getChatHistory(
            @RequestParam String sender,
            @RequestParam String receiver) {

        return chatRepo.findAll()
                .stream()
                .filter(m ->

                        (m.getSenderEmail().equals(sender)
                                && m.getReceiverEmail().equals(receiver))

                        ||

                        (m.getSenderEmail().equals(receiver)
                                && m.getReceiverEmail().equals(sender))

                )
                .toList();
    }
}