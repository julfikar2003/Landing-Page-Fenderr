
import { Link } from 'lucide-react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Verify from './components/Verify'
import Available from './landing ui/available'
import BeFirst from './landing ui/BeFirst'
import Beyond from './landing ui/Beyond'
import Broken from './landing ui/Broken'
import Frequently from './landing ui/Frequently'
import Ready from './landing ui/Ready'
import What from './landing ui/What'
import LinkA from './components/LinkA'

function App() {


  return (
    <>
    <Header />
    <Broken />
    <Verify />
    <What />
    <Beyond />
    <Available />
    <BeFirst />
    <Frequently />
    <Ready />
    <Footer />
    <LinkA />
    </>
  )
}

export default App
