import { Cron } from "croner";

// 패턴: [초] 분 시 일 월 요일 (초는 생략 가능)
const job = new Cron(
    "* * * * * *", // 5분마다
    {
        name: "basic-job",
        timezone: "Asia/Seoul",
        protect: true, // 이전 실행이 안 끝났으면 건너뜀
        catch: (err) => console.error("작업 실패:", err),
    },
    async () => {
        console.log(`[${new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })}] 작업 실행`);
        // 여기에 할 일을 작성하세요
    },
);

console.log("다음 실행:", job.nextRun()?.toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }));

// 종료 신호를 받으면 스케줄 정지
for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.on(signal, () => {
        job.stop();
        console.log("스케줄러 종료");
    });
}