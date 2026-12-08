import './style.css'
import {startGame} from './core/game.js'
try { startGame() } catch(error) { console.error(error); const el=document.createElement('div');el.className='fatal-error';el.textContent='Unable to start the game: '+error.message;document.body.append(el) }
