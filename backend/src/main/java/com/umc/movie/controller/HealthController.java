package com.umc.movie.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Tag(name = "헬스체크", description = "로드 밸런서가 서버 상태를 확인하는 API")
public class HealthController {

    // ALB 타겟 그룹이 주기적으로 호출합니다. 200이 오면 정상 인스턴스로 판단해요
    // DB 상태까지 보면 DB가 잠깐 느릴 때 인스턴스가 통째로 빠질 수 있어서, 앱이 떠 있는지만 확인합니다
    @Operation(summary = "헬스체크", description = "서버가 요청을 받을 수 있는 상태인지 확인합니다.")
    @GetMapping("/health")
    public String health() {
        return "ok";
    }
}