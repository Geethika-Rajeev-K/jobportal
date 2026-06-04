package com.kiwisoft.jobportal.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.ChatMessage;

public interface ChatMessageRepository
        extends JpaRepository<ChatMessage, UUID> {

    List<ChatMessage> findBySenderEmailAndReceiverEmail(
            String sender,
            String receiver);

    List<ChatMessage> findByReceiverEmailAndSenderEmail(
            String receiver,
            String sender);
}