# Testing the Advent Calendar Game

## How to Test:

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser** and go to the URL shown (usually `http://localhost:5173`)

3. **Test the calendar:**
   - You should see a grid of 32 days (1-32)
   - Each day should be clickable
   - Days should have a hover effect

4. **Test Day 1 (Wordle Game):**
   - Click on Day 1
   - A modal should open with the Wordle game
   - You should see a 6x5 grid of empty squares
   - Type letters to make guesses
   - Press Enter to submit guesses
   - The word to guess is "REACT"

5. **Test other days:**
   - Click on any other day (2-32)
   - Should show "Game Coming Soon!" message

6. **Test modal functionality:**
   - Click outside the modal to close it
   - Click the X button to close it
   - Modal should close and return to calendar

## Expected Behavior:

- ✅ Calendar displays 32 clickable days
- ✅ Day 1 opens Wordle game
- ✅ Wordle game accepts keyboard input
- ✅ Wordle game shows color feedback (green/yellow/gray)
- ✅ Other days show "coming soon" message
- ✅ Modal can be closed properly

## Debugging:

Check the browser console for these messages:
- "Day X clicked!" when clicking a day
- "GameModal rendered: isOpen=true, day=X" when modal opens
- "Day X game completed. Won: true/false" when game ends

## Common Issues:

1. **Day 1 not opening:** Check console for click events
2. **Keyboard not working:** Check if modal has focus
3. **Modal not closing:** Check click event handlers
4. **Styling issues:** Check if CSS files are loading

## Wordle Game Rules:

- Guess the 5-letter word "REACT"
- Green = correct letter in correct position
- Yellow = correct letter in wrong position  
- Gray = letter not in the word
- You have 6 attempts
- Type letters and press Enter to submit
