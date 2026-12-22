import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class ProfileServer {
    public static void main(String[] args) throws IOException {
        int port = 8081;
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        server.createContext("/", new ProfileHandler());
        server.setExecutor(null);
        server.start();
        System.out.println("サーバー起動中: http://localhost:" + port);
    }

    static class ProfileHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String html = """
                <!DOCTYPE html>
                <html lang="ja">
                <head>
                  <meta charset="UTF-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                  <title>楠 真志のホームページ</title>
                  <style>
                    * { box-sizing: border-box; }
                    body {
                      margin: 0;
                      font-family: "MS PGothic", "Hiragino Kaku Gothic ProN", sans-serif;
                      color: #000000;
                      display: flex;
                      min-height: 100vh;
                    }
                    nav {
                      width: 190px;
                      min-width: 190px;
                      background-color: #f0f0ff;
                      border-right: 3px double #999999;
                      padding: 24px 16px;
                      line-height: 2.2;
                      font-size: 14px;
                    }
                    nav ul { list-style: none; padding: 0; margin: 0; }
                    nav li::before { content: "● "; color: #3366cc; font-size: 12px; }
                    nav a { color: #0000ee; text-decoration: underline; }
                    nav a:visited { color: #551a8b; }
                    main {
                      flex: 1;
                      padding: 24px 36px;
                      background-color: #ffffff;
                      background-image: radial-gradient(#e6e6ff 1px, transparent 1px);
                      background-size: 18px 18px;
                    }
                    h1 {
                      text-align: center;
                      font-size: 28px;
                      margin: 8px 0 24px 0;
                      letter-spacing: 0.05em;
                    }
                    .profile-table {
                      width: 100%;
                      max-width: 560px;
                      margin: 0 auto 24px auto;
                      border-collapse: collapse;
                      background: #ffffff;
                      border: 2px ridge #999999;
                    }
                    .profile-table th,
                    .profile-table td {
                      padding: 10px 14px;
                      border: 1px solid #cccccc;
                      font-size: 15px;
                      line-height: 1.6;
                      text-align: left;
                    }
                    .profile-table th {
                      width: 130px;
                      background: #f5f5ff;
                      font-weight: bold;
                    }
                    hr { border: 0; border-top: 2px groove #cccccc; margin: 24px 0; }
                    .section-title { font-size: 16px; font-weight: bold; margin-bottom: 10px; }
                    .news-list { padding-left: 20px; font-size: 14px; line-height: 1.9; }
                    .center-note { text-align: center; font-size: 12px; color: #444444; margin-top: 32px; }
                    @media (max-width: 640px) {
                      body { flex-direction: column; }
                      nav { width: 100%; border-right: none; border-bottom: 3px double #999999; }
                      main { padding: 20px 16px; }
                    }
                  </style>
                </head>
                <body>
                  <nav>
                    <ul>
                      <li><a href="#top">トップ</a></li>
                      <li><a href="#profile">プロフィール</a></li>
                      <li><a href="#likes">好きなこと・興味</a></li>
                      <li><a href="#news">最新情報</a></li>
                    </ul>
                  </nav>

                  <main id="top">
                    <h1>楠 真志のホームページ</h1>

                    <table class="profile-table" id="profile">
                      <tr>
                        <th>プロフィール</th>
                        <td>楠 真志(くすのき　しんじ)</td>
                        <td>kusunoki shinji</td>
                        <td>生年月日:2007年8月16日</td>
                        <td>血液型:A型</td>
                      </tr>
                    </table>

                    <hr>

                    <div id="likes">
                      <div class="section-title">★★★ 好きなこと・興味 ★★★</div>
                      <ul class="news-list">
                        <li>カラオケ</li>
                        <li>ゲーム（RPG・TPS系のゲーム）</li>
                      </ul>
                    </div>

                    <hr>

                    <div id="news">
                      <div class="section-title">★★★ 最新情報 ★★★</div>
                      <ul class="news-list">
                        <li><strong>2026年12月</strong> 自己紹介ホームページを作成しました。</li>
                      </ul>
                    </div>

                    <hr>

                    <p class="center-note">
                      当ページは 阿部寛のホームページを参考にして作成されています。
                    </p>
                  </main>
                </body>
                </html>
                """;

            byte[] responseBytes = html.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "text/html; charset=UTF-8");
            exchange.sendResponseHeaders(200, responseBytes.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(responseBytes);
            }
        }
    }
}