import AnchorLink from "react-anchor-link-smooth-scroll"

type Props = {
    page: string;
}

function NavLink({
    page,
}: Props) {
  return (
    <AnchorLink>
        {page}
    </AnchorLink>
  )
}

export default NavLink