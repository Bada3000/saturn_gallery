import Link from "next/link";

const nav_links = [
    {
        'text': 'Контакты',
        'href': '/contacts'
    },
    {
        'text': 'Играть',
        'href': '/play'
    }
]
const AllLinks = nav_links.map((val)=> 
    <Link className="hover:text-zinc-400 transition" key={val.text} href={val.href}>{val.text}</Link>
)
const Header = () => {
    return <div className="flex flex-col lg:flex-row items-center justify-between border-b border-b-gray-400 bg-neutral-900 rounded-b-2xl px-10 py-7 ">
        <h1 className="header_logo text-5xl font-bold">SATURN</h1>
        <div className="header_links flex gap-5">
            {AllLinks}
        </div>
    </div>
}
 
export default Header;