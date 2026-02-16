import React from 'react'
import SideBar from '../components/SideBar'
import MessageArea from '../components/MessageArea'
import { useSelector } from 'react-redux'
import useMessage from '../hooks/useMessage'

function Home() {
  const {selectedUser} = useSelector(state=>state.user)
  useMessage();
  return (
    <div className="w-full h-[100dvh] flex overflow-hidden">
  <SideBar />
  <MessageArea />
</div>

  )
}

export default Home