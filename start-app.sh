#!/bin/bash

echo "Starting Zen Todo App..."
echo

echo "Starting Backend Server..."
gnome-terminal --title="Backend Server" -- bash -c "cd backend && npm run dev; exec bash" &

echo "Waiting 3 seconds for backend to start..."
sleep 3

echo "Starting Frontend Server..."
gnome-terminal --title="Frontend Server" -- bash -c "cd zen-todo-auth && npm run dev; exec bash" &

echo
echo "Both servers are starting..."
echo "Backend: http://localhost:3000"
echo "Frontend: http://localhost:5173"
echo
echo "Press Ctrl+C to exit..."
wait 