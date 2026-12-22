import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class ProfileServer {
    public static void main(String[] args) throws IOException {
        int port = 8080;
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
                  <title>楠自己紹介ページ</title>
                  <style>
                    body {
                      font-family: sans-serif;
                      max-width: 720px;
                      margin: 40px auto;
                      padding: 0 20px;
                      line-height: 1.7;
                      color: #222;
                    }
                    .card {
                      border: 1px solid #ddd;
                      border-radius: 12px;
                      padding: 24px;
                      background: #fafafa;
                    }
                    h1 { margin-top: 0; }
                    ul { padding-left: 20px; }
                  </style>
                </head>
                <body>
                  <div class="card">
                    <h1>こんにちは、楠です</h1>
                    <p><strong>名前：</strong> 楠　真志</p>
                    <p><strong>ひとこと：</strong> </p>
                    <h2>好きなこと・興味</h2>
                    <ul>
                      <li></li>
                      <li>ゲーム（RPG・TPS）</li>
                    </ul>
                  </div>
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
