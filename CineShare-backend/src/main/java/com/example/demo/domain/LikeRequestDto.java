package com.example.demo.domain;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LikeRequestDto {

    private Integer movieId;
    private String userEmail;

}
