interface Props{
    children: React.ReactNode
}

const Layout = ({children}: Props)=>{
    return (
        <div className="bg-muted flex flex-col p-2">
            {children}
        </div>
    )
}

export default Layout