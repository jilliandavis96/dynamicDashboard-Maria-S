import React from 'react';

function DynamicDashboard() {
    // 1. Dynamic Greeting - user's name
    const userName = "Maria";

    // 2. Conditional Content - premium status
    const isPremium = true; // Change to false to test

    // 3. Task List - array of tasks
    const tasks = [
        { taskName: "Complete LaunchCode assignments", completed: true },
        { taskName: "Practice React components", completed: true },
        { taskName: "Build portfolio website", completed: false },
        { taskName: "Study for coding interview", completed: false },
        { taskName: "Attend Lagree class", completed: true }
    ];

    // Stretch Goal: Current date
    const currentDate = new Date().toLocaleDateString();

    // Stretch Goal: Task counts
    const completedCount = tasks.filter(task => task.completed).length;
    const incompleteCount = tasks.filter(task => !task.completed).length;

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            {/* Stretch Goal: Date Display */}
            <p style={{ textAlign: 'right', color: '#666' }}>
                {currentDate}
            </p>

            {/* 1. Dynamic Greeting */}
            <h1>Welcome, {userName}!</h1>

            {/* 2. Conditional Content */}
            <p style={{ 
                backgroundColor: isPremium ? '#e8f5e9' : '#fff3e0',
                padding: '15px',
                borderRadius: '5px',
                fontWeight: 'bold'
            }}>
                {isPremium 
                    ? "Thank you for being a premium member!" 
                    : "Upgrade to premium to enjoy exclusive features!"}
            </p>

            {/* 3. Task List */}
            <h2>Your Tasks</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {tasks.map((task, index) => (
                    <li 
                        key={index}
                        style={{
                            padding: '10px',
                            marginBottom: '8px',
                            backgroundColor: '#f5f5f5',
                            borderRadius: '5px',
                            // Stretch Goal: Green text for completed tasks
                            color: task.completed ? 'green' : 'black'
                        }}
                    >
                        {task.completed ? '✅' : '❌'} {task.taskName}
                    </li>
                ))}
            </ul>

            {/* Stretch Goal: Task Counts */}
            <div style={{ 
                marginTop: '20px', 
                padding: '15px', 
                backgroundColor: '#e3f2fd',
                borderRadius: '5px'
            }}>
                <p><strong>Completed:</strong> {completedCount}</p>
                <p><strong>Incomplete:</strong> {incompleteCount}</p>
            </div>
        </div>
    );
}

export default DynamicDashboard;