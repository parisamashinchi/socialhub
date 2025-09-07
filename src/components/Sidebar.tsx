import { currentUser } from '@clerk/nextjs/server'
import React from 'react'
import UnauthorizedSidebar from './UnauthorizedSidebar'
import AuthorizedSidebar from './AuthorizedSidebar';

const Sidebar = async () => {
const userAuth = await currentUser();
  return (
    <div>
        {userAuth
        ? <AuthorizedSidebar profileImg={userAuth.imageUrl}/>
        : <UnauthorizedSidebar />    
        }
    </div>
  )
}

export default Sidebar