// Each task has an action, a concrete outcome and a suggested piece of evidence.
export const projects = [
  {
    id: 'sprint',
    title: 'Focus Sprint Timer',
    level: 'Beginner',
    hours: '3–4',
    types: ['Coding', 'Design'],
    description: 'Build a study timer that alternates focus sessions with short breaks.',
    overview:
      'Create a single-screen timer for students who want to study in short bursts. Let them start, pause and reset a 25-minute sprint, then switch to a five-minute break.',
    needs: [
      'A browser and a code editor',
      'Basic HTML, CSS and JavaScript',
      'Paper or a wireframing tool',
    ],
    deliverables: [
      'A working timer with focus and break modes',
      'A phone-sized layout and a desktop layout',
      'A short demo and notes on timing accuracy',
    ],
    milestones: [
      {
        name: 'Plan the timer',
        tasks: [
          [
            'Sketch the timer screen',
            'Draw the screen a student sees before a sprint. Put the countdown at the center and label the current mode. Decide where the controls should sit on a phone.',
            'Share a sketch or describe the layout and control placement.',
          ],
          [
            'Define timer states',
            'List what should happen when someone presses Start, Pause, Resume or Reset. Include what happens at zero for each mode.',
            'Add your state transitions as a note or link a diagram.',
          ],
        ],
      },
      {
        name: 'Build the experience',
        tasks: [
          [
            'Create the timer layout',
            'Build the display, mode label and controls. Make the digits easy to read at a distance. Test the layout at a width of 360 pixels.',
            'Describe your responsive styling or link a screenshot.',
          ],
          [
            'Wire up the countdown',
            'Calculate time remaining from an end time. Stop the clock when paused and prevent duplicate intervals. At zero, offer the next mode.',
            'Link the code or explain how pausing and resuming work.',
          ],
        ],
      },
      {
        name: 'Test and share',
        tasks: [
          [
            'Check the transitions',
            'Temporarily shorten each session to a few seconds. Test rapid starts, pause and reset, and a full focus-to-break cycle. Restore the original durations.',
            'Record what happened in each check and any fixes.',
          ],
          [
            'Present your timer',
            'Prepare a short walkthrough of both modes. Show how the timer adapts to a smaller screen and explain one design choice.',
            'Link a demo or summarize the walkthrough and where you saved it.',
          ],
        ],
      },
    ],
  },
  {
    id: 'cycle',
    title: 'Campus Cycle Map',
    level: 'Intermediate',
    hours: '5–6',
    types: ['Research', 'Design'],
    description: 'Design a bike-friendly map of campus routes and parking spots.',
    overview:
      'Help a new student find their way from a residence hall to the library by bike. Research two route options and turn your findings into a mobile map with helpful landmarks and bike racks.',
    needs: [
      'A campus sketch or a fictional campus layout',
      'A drawing or design tool',
      'A way to collect feedback on your map',
    ],
    deliverables: [
      'A comparison of two campus routes',
      'A mobile map with a legend and bike parking',
      'One revision based on a usability check',
    ],
    milestones: [
      {
        name: 'Research the routes',
        tasks: [
          [
            'Identify key stops',
            'Choose a residence hall, a library, two landmarks and a bike rack. Note what a first-time visitor could use to recognize each stop.',
            'List your stops and the visual cues you chose.',
          ],
          [
            'Compare two routes',
            'Draw two paths between the hall and the library. Compare distance, turns and available parking. Label assumptions if you are using a fictional campus.',
            'Link your comparison or summarize which route you recommend and why.',
          ],
        ],
      },
      {
        name: 'Design the map',
        tasks: [
          [
            'Create the legend',
            'Choose symbols for bike racks, entrances and landmarks. Make the routes distinguishable by both pattern and color.',
            'Share a legend or explain each symbol and pattern.',
          ],
          [
            'Draw the mobile map',
            'Fit both paths, labels and a compact legend on a phone screen. Highlight the starting point and show where to park at the destination.',
            'Link the draft or describe how someone would follow the map.',
          ],
        ],
      },
      {
        name: 'Validate and refine',
        tasks: [
          [
            'Try a navigation exercise',
            'Ask a peer to trace a route from the hall to the nearest library bike rack. Alternatively, run a step-by-step walkthrough yourself. Note any unclear choices.',
            'Describe one point of confusion and how you spotted it.',
          ],
          [
            'Revise the final map',
            'Address the biggest issue from your walkthrough. Check labels at phone size, export the map and add a short route recommendation.',
            'Link the final map or record the change and your recommendation.',
          ],
        ],
      },
    ],
  },
  {
    id: 'radio',
    title: 'Campus Radio Player',
    level: 'Advanced',
    hours: '8–10',
    types: ['Coding', 'Testing'],
    description: 'Create and test a web player for student radio shows and playlists.',
    overview:
      'Turn three short audio clips into a campus radio playlist. Build playback controls, show elapsed time and support keyboard navigation. Plan for unavailable tracks and interrupted playback.',
    needs: [
      'A code editor and a modern browser',
      'Experience with JavaScript events and audio elements',
      'Three short audio samples you create or have permission to use',
    ],
    deliverables: [
      'A working player with track selection and seeking',
      'Keyboard-accessible playback controls',
      'Test results covering playback and error recovery',
    ],
    milestones: [
      {
        name: 'Set up the playlist',
        tasks: [
          [
            'Organize sample tracks',
            'Create three short audio clips, then prepare a list with a title, show name and local audio path for each one. Verify the browser can play them.',
            'List your tracks and how you checked their formats.',
          ],
          [
            'Build the player shell',
            'Show the current track, playlist, progress slider and controls. Use labeled buttons, a logical tab order and a clear selected state.',
            'Link your interface or note the order of the controls.',
          ],
        ],
      },
      {
        name: 'Connect playback',
        tasks: [
          [
            'Handle playback events',
            'Connect play and pause to a single audio element. Use its events to keep elapsed time and the progress slider in sync. Enable seeking after metadata loads.',
            'Explain the events you used or link your implementation.',
          ],
          [
            'Enable track switching',
            'Support next, previous and direct selection. Advance when a clip ends and stop after the last one. Display a helpful message for an unavailable clip.',
            'Describe your end-of-playlist and error behavior.',
          ],
        ],
      },
      {
        name: 'Test and deliver',
        tasks: [
          [
            'Run playback checks',
            'Try playing, pausing, seeking and switching clips using only the keyboard. Simulate a missing file and check that another track can still play.',
            'Record the expected and actual outcomes, including any failures.',
          ],
          [
            'Polish the player',
            'Fix any failed checks and repeat them. Prepare a quick demonstration that includes keyboard control, switching tracks and recovering from a missing file.',
            'Link the finished demo or summarize the fixes and retest results.',
          ],
        ],
      },
    ],
  },
]

export const tasksOf = (project) => project.milestones.flatMap((milestone) => milestone.tasks)
export function progress(project, record) {
  const total = tasksOf(project).length
  const done = tasksOf(project).filter((_, i) => record?.tasks[i]?.done).length
  return { total, done, percent: Math.round((done / total) * 100), complete: done === total }
}
