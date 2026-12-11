import React, { useEffect, useRef } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout = () => {
    const mainRef = useRef(null)

    useEffect(() => {
        const mainEl = mainRef.current
        if (!mainEl) return

        const triggerInit = () => {
            if (typeof window.initSpeddyProp === 'function') {
                window.initSpeddyProp()
            }
        }

        triggerInit()
        const observer = new MutationObserver(triggerInit)
        observer.observe(mainEl, { childList: true })
        return () => observer.disconnect()
    }, [])

    return (
        <>
            <Navbar />
            <main ref={mainRef}>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}

export default Layout
