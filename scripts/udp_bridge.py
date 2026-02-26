import socket
import json
import time

class RoboBridge:
    def __init__(self, ip="0.0.0.0", port=5005):
        self.ip = ip
        self.port = port
        self.sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        # Allow immediate reuse of the port after restart (macOS/Unix specific)
        self.sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            self.sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEPORT, 1)
        except AttributeError:
            pass # SO_REUSEPORT not available on all systems
            
        try:
            self.sock.bind((self.ip, self.port))
        except OSError as e:
            if e.errno == 48:
                print(f"\033[91mError: Port {self.port} is blocked by another process.\033[0m")
                print("Tip: Run 'lsof -i :5005' to find the PID and 'kill -9 <PID>' to clear it.")
                exit(1)
            raise e
        
        print("\033[94m" + "="*50)
        print("🤖 ULTIMATE ROBOT CHASSIS - CONNECTIVITY HUB")
        print("="*50 + "\033[0m")
        print(f"📡 Status: \033[92mONLINE\033[0m")
        print(f"🔗 Bridge: {self.ip}:{self.port}")
        print(f"🎮 Mode:   Mobile/UDP (Ready for X,Y data)")
        print("-" * 50)
        print("Listening for incoming robot commands...")

    def listen(self):
        try:
            while True:
                data, addr = self.sock.recvfrom(1024)
                try:
                    payload = json.loads(data.decode('utf-8'))
                    x = payload.get('x', 0)
                    y = payload.get('y', 0)
                    self.process_input(x, y)
                except json.JSONDecodeError:
                    # Handle raw string data if not JSON
                    raw_data = data.decode('utf-8')
                    print(f"Received raw data: {raw_data} from {addr}")
        except KeyboardInterrupt:
            print("\nShutting down bridge...")
        finally:
            self.sock.close()

    def process_input(self, x, y):
        # This is where you would interface with Webots or CoppeliaSim
        # For now, we simulate the output
        print(f"Translating Mobile Input -> X: {x}, Y: {y} | Applied to Drivetrain")
        
        # Example Drivetrain Logic (Simplified)
        left_speed = y + x
        right_speed = y - x
        # print(f"Motor Speeds -> Left: {left_speed}, Right: {right_speed}")

if __name__ == "__main__":
    bridge = RoboBridge()
    bridge.listen()
