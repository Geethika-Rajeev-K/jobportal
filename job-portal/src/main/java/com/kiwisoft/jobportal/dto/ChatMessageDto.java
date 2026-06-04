package com.kiwisoft.jobportal.dto;

import lombok.Data;

@Data
public class ChatMessageDto {

    private String senderEmail;

    private String receiverEmail;

    private String senderName;

    private String message;
}