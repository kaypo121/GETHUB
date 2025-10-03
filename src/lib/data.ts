import type { User, Project, Notification, FileSystemNode, Post } from './definitions';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

export const users: User[] = [
  {
    id: '1',
    name: 'Jane Doe',
    username: 'janedoe',
    avatarUrl: getImage('user-1')?.imageUrl || '',
    bio: 'Full-stack developer passionate about open-source and building communities. Creator of TaskMaster.',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
    hasStories: true,
  },
  {
    id: '2',
    name: 'John Smith',
    username: 'johnsmith',
    avatarUrl: getImage('user-2')?.imageUrl || '',
    bio: 'Indie game developer and pixel artist. Currently working on Galaxy Miner.',
    skills: ['Unity', 'C#', 'Python', 'Aseprite'],
    hasStories: true,
  },
  {
    id: '3',
    name: 'Alex Ray',
    username: 'alexray',
    avatarUrl: getImage('user-3')?.imageUrl || '',
    bio: 'Data scientist and ML engineer. I love turning data into beautiful visualizations.',
    skills: ['Python', 'TensorFlow', 'D3.js', 'Next.js'],
  },
];

const taskMasterFiles: FileSystemNode[] = [
  {
    type: 'directory',
    name: 'src',
    children: [
      {
        type: 'file',
        name: 'index.js',
        content: `import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);`
      },
      {
        type: 'file',
        name: 'App.js',
        content: `import React from 'react';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="App">
      <TodoList />
    </div>
  );
}

export default App;
`
      },
      {
        type: 'directory',
        name: 'components',
        children: [
          {
            type: 'file',
            name: 'TodoList.js',
            content: `import { useState } from 'react';

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { text: newTask, id: Date.now() }]);
      setNewTask('');
    }
  };

  return (
    <div>
      <h1>My Tasks</h1>
      <input 
        value={newTask} 
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map(task => <li key={task.id}>{task.text}</li>)}
      </ul>
    </div>
  );
}`
          }
        ]
      }
    ]
  },
  {
    type: 'file',
    name: 'package.json',
    content: `{
  "name": "taskmaster",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  }
}`
  }
];

export let projects: Project[] = [
  {
    id: '1',
    title: 'TaskMaster',
    description:
      'A sleek and intuitive to-do list application designed to boost productivity. Built with React and a custom backend.',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    videoThumbnailUrl: getImage('project-1')?.imageUrl || '',
    files: taskMasterFiles,
    tags: ['React', 'JavaScript', 'Productivity', 'WebApp'],
    author: users[0],
    collaborators: [users[2]],
    likes: 128,
    comments: 12,
    createdAt: '2024-05-20T10:00:00Z',
  },
  {
    id: '2',
    title: 'Galaxy Miner',
    description: 'A retro-inspired arcade game about mining asteroids for precious resources. Made with Unity.',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    videoThumbnailUrl: getImage('project-2')?.imageUrl || '',
    files: [
        {
          type: 'directory',
          name: 'Scripts',
          children: [{
            type: 'file',
            name: 'PlayerController.cs',
            content: `public class PlayerController : MonoBehaviour
{
    public float moveSpeed = 5f;
    private Rigidbody2D rb;

    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
    }

    void Update()
    {
        float moveHorizontal = Input.GetAxis("Horizontal");
        float moveVertical = Input.GetAxis("Vertical");
        Vector2 movement = new Vector2(moveHorizontal, moveVertical);
        rb.velocity = movement * moveSpeed;
    }
}`
          }]
        }
    ],
    tags: ['GameDev', 'Unity', 'C#', 'PixelArt'],
    author: users[1],
    likes: 482,
    comments: 45,
    createdAt: '2024-05-19T15:30:00Z',
  },
  {
    id: '3',
    title: 'Market Trends Dashboard',
    description: 'A dynamic dashboard for visualizing stock market trends using D3.js and a Python backend.',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    videoThumbnailUrl: getImage('project-3')?.imageUrl || '',
    files: [
      {
        type: 'file',
        name: 'chart.js',
        content: `import * as d3 from 'd3';

function createChart(data) {
  const svg = d3.select("#chart")
    .append("svg")
    .attr("width", 800)
    .attr("height", 600);
  
  // ... D3.js chart rendering logic
  svg.selectAll("rect")
    .data(data)
    .enter()
    .append("rect")
    // ... attributes
}
`
      }
    ],
    tags: ['DataViz', 'D3.js', 'Python', 'MachineLearning'],
    author: users[2],
    collaborators: [users[0], users[1]],
    likes: 720,
    comments: 88,
    createdAt: '2024-05-18T11:00:00Z',
  },
   {
    id: '4',
    title: 'SwiftWeather Mobile App',
    description:
      'A clean and minimal weather app for iOS and Android. It provides real-time weather updates with a beautiful UI.',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    videoThumbnailUrl: getImage('project-4')?.imageUrl || '',
    files: [{
      type: 'file',
      name: 'WeatherCard.js',
      content: `// React Native Weather Component
const WeatherCard = ({ data }) => (
  <View style={styles.card}>
    <Text style={styles.city}>{data.city}</Text>
    <Text style={styles.temp}>{data.temperature}°C</Text>
    <Image source={{ uri: data.iconUrl }} style={styles.icon} />
  </View>
);`
    }],
    tags: ['React Native', 'Mobile', 'UI/UX', 'API'],
    author: users[0],
    likes: 315,
    comments: 25,
    createdAt: '2024-05-17T09:00:00Z',
  },
  {
    id: '5',
    title: 'Portfolio & Blog',
    description:
      'A personal website built with Next.js to showcase my projects and write about my development journey.',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    videoThumbnailUrl: getImage('project-5')?.imageUrl || '',
    files: [
      {
        type: 'directory',
        name: 'pages',
        children: [{
            type: 'file',
            name: 'index.tsx',
            content: `// pages/index.tsx
import Layout from '../components/Layout';
import PostList from '../components/PostList';
import { getSortedPostsData } from '../lib/posts';

export default function Home({ allPostsData }) {
  return (
    <Layout>
      <section>
        <h2>Blog</h2>
        <PostList posts={allPostsData} />
      </section>
    </Layout>
  );
}`
          }]
      }
    ],
    tags: ['Next.js', 'React', 'WebDev', 'Blog'],
    author: users[1],
    likes: 240,
    comments: 18,
    createdAt: '2024-05-16T18:45:00Z',
  },
  {
    id: '6',
    title: 'Object Detection AI',
    description:
      'A Python script that uses TensorFlow to identify and label objects from a live camera feed.',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    videoThumbnailUrl: getImage('project-6')?.imageUrl || '',
    files: [{
      type: 'file',
      name: 'detect.py',
      content: `import cv2
import tensorflow as tf

# Load the trained model
model = tf.saved_model.load('path/to/model')

cap = cv2.VideoCapture(0)

while True:
    ret, frame = cap.read()
    if not ret:
        break
    
    # Perform detection
    # ...
    
    cv2.imshow('Object Detection', frame)
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
`
    }],
    tags: ['AI', 'Python', 'TensorFlow', 'ComputerVision'],
    author: users[2],
    likes: 980,
    comments: 150,
    createdAt: '2024-05-15T14:20:00Z',
  },
];

export const posts: Post[] = [
  {
    id: '1',
    author: users[0],
    content: 'Just shipped version 1.1 of TaskMaster! It includes a new feature for recurring tasks. Let me know what you think!',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    likes: 42,
    comments: 8,
    createdAt: '2024-05-21T14:00:00Z',
  },
  {
    id: '2',
    author: users[1],
    content: 'Thinking about the next enemy design for Galaxy Miner. Should it be a space pirate ship or a giant cosmic squid? 🦑',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    likes: 156,
    comments: 32,
    createdAt: '2024-05-21T09:30:00Z',
  },
  {
    id: '3',
    author: users[1],
    content: 'Working on a new shader for the asteroids. Trying to get that perfect low-poly, retro look!',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    likes: 98,
    comments: 12,
    createdAt: '2024-05-22T11:00:00Z',
  }
];


export const notifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    user: users[1],
    project: projects[0],
    createdAt: '2024-05-20T12:05:00Z',
    read: false,
  },
  {
    id: '2',
    type: 'comment',
    user: users[2],
    project: projects[0],
    comment_preview: 'This looks amazing! How did you handle state management?',
    createdAt: '2024-05-20T11:30:00Z',
    read: false,
  },
  {
    id: '3',
    type: 'follow',
    user: users[1],
    createdAt: '2024-05-19T18:00:00Z',
    read: true,
  },
    {
    id: '4',
    type: 'like',
    user: users[0],
    project: projects[1],
    createdAt: '2024-05-19T16:15:00Z',
    read: true,
  },
];
