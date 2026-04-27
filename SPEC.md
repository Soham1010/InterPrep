# InterPrep - Interview Practice Web App

## Project Overview
- **Project Name**: InterPrep
- **Type**: Web Application (Next.js)
- **Core Functionality**: Interview practice platform where users can practice predefined or custom interview questions while recording themselves via webcam. Videos are stored in Box cloud storage.
- **Target Users**: Job seekers preparing for interviews

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules
- **Video Recording**: react-webcam
- **Storage**: Box API (box-node-sdk)
- **Icons**: lucide-react

## UI/UX Specification

### Color Palette
- **Background**: `#0D0D0D` (deep black)
- **Surface**: `#1A1A1A` (card backgrounds)
- **Surface Elevated**: `#242424` (hover states)
- **Primary**: `#00E5A0` (mint green - main accent)
- **Primary Hover**: `#00CC8E`
- **Secondary**: `#FF6B6B` (coral red - record button)
- **Text Primary**: `#FFFFFF`
- **Text Secondary**: `#A0A0A0`
- **Border**: `#333333`
- **Success**: `#00E5A0`
- **Recording**: `#FF4757`

### Typography
- **Font Family**: "DM Sans" (headings), "IBM Plex Mono" (code/question numbers)
- **Heading 1**: 32px, 700 weight
- **Heading 2**: 24px, 600 weight
- **Body**: 16px, 400 weight
- **Small**: 14px, 400 weight
- **Question Number**: 14px, IBM Plex Mono, 500 weight

### Layout Structure
- **Max Width**: 1200px centered
- **Responsive Breakpoints**:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Page Sections

#### 1. Header
- Logo "InterPrep" on left (mint green accent)
- Navigation: "Practice" | "Custom Questions" | "My Recordings"
- Subtle bottom border `#333333`

#### 2. Main Practice View (Default)
- **Left Panel (40%)**: Question list
  - Category tabs: "Behavioral" | "Technical" | "Situational"
  - Scrollable question list with hover states
  - Each question: number, category tag, preview text
  - Active question highlighted with mint border

- **Right Panel (60%)**: Recording area
  - Webcam preview (16:9 aspect ratio, rounded corners 12px)
  - Question display at top with large text
  - Timer display (MM:SS format)
  - Control bar: Record/Stop/Replay buttons
  - Upload to Box button (after recording)

#### 3. Custom Questions View
- Text input field for adding custom questions
- "Add Question" button
- List of custom questions added
- Option to delete custom questions
- "Practice This" button for each custom question

#### 4. Recordings View
- Grid of recorded video thumbnails
- Video name, date, duration
- Play button to watch
- Delete button

### Components

#### QuestionCard
- States: default, hover, active/selected
- Padding: 16px
- Border radius: 8px
- Show question number (monospace), category tag, question text preview

#### RecordButton
- Idle: Coral red (`#FF6B6B`) circle with white microphone icon
- Recording: Pulsing red (`#FF4757`) with animation
- Size: 64px diameter

#### WebcamPreview
- Rounded container with border
- Overlay controls on hover
- Mirror effect for natural feel

#### Timer
- Monospace font, large display
- Green (`#00E5A0`) when running

### Animations
- Button hover: scale 1.05, 150ms ease
- Card hover: background color shift, 200ms ease
- Recording pulse: keyframe animation, 1s infinite
- Page transitions: fade, 200ms
- Webcam start: subtle scale from 0.95

## Functionality Specification

### Core Features

#### 1. Predefined Questions Library
Categories:
- **Behavioral** (15 questions): STAR method questions about past experiences
- **Technical** (15 questions): Role-specific technical questions
- **Situational** (10 questions): Hypothetical scenarios

Sample Questions:
- Behavioral: "Tell me about a time you had to work with a difficult team member..."
- Technical: "Explain the difference between REST and GraphQL..."
- Situational: "How would you handle a project deadline being moved up..."

#### 2. Video Recording
- Use react-webcam for capture
- Record in WebM format
- Max duration: 5 minutes (configurable)
- Auto-stop at limit
- Preview before saving

#### 3. Custom Questions
- Add via text input
- Persist in localStorage
- Edit and delete options
- Practice custom questions the same way

#### 4. Box API Integration
- Upload recorded videos to Box
- Create folder for each user session
- Store metadata: question, date, duration
- List user's recorded videos
- Playback from Box

### User Flows

#### Practice Flow
1. Select question category
2. Click question to practice
3. Allow camera/mic permissions
4. Click Record button (3-2-1 countdown)
5. Answer question (timer runs)
6. Click Stop or auto-stop
7. Preview recording
8. Upload to Box or discard

#### Custom Question Flow
1. Navigate to Custom Questions
2. Enter question in text field
3. Click Add Question
4. Click Practice on question
5. Follow Practice Flow

### Edge Cases
- Camera/mic permission denied: Show permission request instructions
- Storage full: Alert user before recording
- Box API error: Retry with exponential backoff, show error message
- Browser not supported: Show compatibility message

## Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with mint green accents renders correctly
- [ ] Questions display in categorized tabs
- [ ] Webcam preview shows live feed
- [ ] Record button pulses when recording
- [ ] Timer counts up correctly
- [ ] Custom question input works

### Functional Checkpoints
- [ ] Can navigate between all views
- [ ] Can select and practice predefined questions
- [ ] Can record video with webcam
- [ ] Can add custom questions
- [ ] Can delete custom questions
- [ ] Recording saves to local blob
- [ ] Box upload initiates (needs API key)

### Performance
- [ ] Webcam starts within 2 seconds
- [ ] No frame drops during recording
- [ ] UI responsive during recording