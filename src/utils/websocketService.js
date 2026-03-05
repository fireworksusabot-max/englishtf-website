// src/utils/websocketService.js
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';

class WebSocketService {
    constructor() {
        this.stompClient = null;
        this.socket = null;
    }

    connect(url, onMessageCallback) {
        // 创建 WebSocket 连接
        this.socket = new SockJS(url);
        this.stompClient = new Client({
            webSocketFactory: () => this.socket,
            onConnect: (frame) => {
                console.log('WebSocket连接成功', frame);
                // 订阅消息
                this.stompClient.subscribe('/topic/notifications', (messageOutput) => {
                    onMessageCallback(messageOutput.body); // 接收到消息后执行回调
                });
            },
            onStompError: (error) => {
                console.error('WebSocket连接错误', error);
            },
            debug: (str) => {
                console.log(str);
            }
        });

        // 连接 WebSocket
        this.stompClient.activate();
    }

    disconnect() {
        if (this.stompClient) {
            this.stompClient.deactivate(); // 关闭连接
        }
    }

    sendMessage(destination, message) {
        if (this.stompClient && this.stompClient.connected) {
            this.stompClient.send(destination, {}, JSON.stringify(message));
        }
    }
}

export default new WebSocketService();
