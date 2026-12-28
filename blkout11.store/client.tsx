import {hydrateRoot} from 'react-dom/client'
import Journal from './app/journal'
hydrateRoot(document.getElementById('root'),<Journal {...JSON.parse(document.getElementById('props').textContent)}/>)
