export function Header(props){
    return <>
    <header id="header">
        <img src={props.pnLogo} alt="PN Logo" />
        <h1>Students results for {props.bacthName}</h1>
    </header>
    </>
}