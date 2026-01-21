import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const terminalCommands = [
  { command: '$ go build -o devhub ./cmd/server', delay: 100 },
  { command: '$ docker compose up -d postgres redis', delay: 150 },
  { command: '$ npm run build:production', delay: 120 },
  { command: '$ kubectl apply -f deployment.yaml', delay: 180 },
  { command: '$ git push origin main --force-with-lease', delay: 100 },
  { command: '$ systemctl start devhub-api.service', delay: 140 },
  { command: '$ psql -c "CREATE DATABASE devhub_prod"', delay: 160 },
  { command: '$ nginx -t && nginx -s reload', delay: 110 },
  { command: '$ ssh deploy@vps.devhubinc.com', delay: 130 },
  { command: '$ yarn workspace @devhub/api start', delay: 145 },
  { command: '$ mongod --replSet rs0 --bind_ip_all', delay: 170 },
  { command: '$ certbot renew --nginx', delay: 125 },
  { command: '$ go test ./... -cover -race', delay: 155 },
  { command: '$ react-native run-android --variant=release', delay: 190 },
  { command: '$ php artisan migrate --seed', delay: 135 },
];

interface TerminalLine {
  id: number;
  text: string;
  x: number;
  y: number;
  opacity: number;
  speed: number;
}

export default function TerminalBackground() {
  const [lines, setLines] = useState<TerminalLine[]>([]);

  const createLine = useCallback((id: number): TerminalLine => {
    const command = terminalCommands[Math.floor(Math.random() * terminalCommands.length)];
    return {
      id,
      text: command.command,
      x: Math.random() * 80 + 5,
      y: -10,
      opacity: Math.random() * 0.3 + 0.1,
      speed: Math.random() * 0.3 + 0.2,
    };
  }, []);

  useEffect(() => {
    // Initialize with some lines
    const initialLines: TerminalLine[] = [];
    for (let i = 0; i < 15; i++) {
      const line = createLine(i);
      line.y = Math.random() * 100;
      initialLines.push(line);
    }
    setLines(initialLines);

    let lineId = 15;
    
    // Animation loop
    const interval = setInterval(() => {
      setLines(prevLines => {
        // Move existing lines down
        const updatedLines = prevLines.map(line => ({
          ...line,
          y: line.y + line.speed,
        })).filter(line => line.y < 110);

        // Add new lines occasionally
        if (updatedLines.length < 15 && Math.random() > 0.7) {
          updatedLines.push(createLine(lineId++));
        }

        return updatedLines;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [createLine]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {lines.map((line) => (
        <motion.div
          key={line.id}
          className="absolute font-mono text-xs whitespace-nowrap"
          style={{
            left: `${line.x}%`,
            top: `${line.y}%`,
            opacity: line.opacity,
            color: 'hsl(120, 100%, 50%)',
            textShadow: '0 0 10px hsl(120, 100%, 50%, 0.5)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: line.opacity }}
          transition={{ duration: 0.5 }}
        >
          {line.text}
        </motion.div>
      ))}
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />
    </div>
  );
}
