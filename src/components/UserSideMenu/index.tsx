import AdminPageLink from "../admin/AdminPageLink";
import SideMenu from "../SideMenu";

export default function UserSideMenu() {
  const links = [
    {
      itemName: "Início",
      links: [
        {
          linkName: "Dashboard",
          linkHref: "/dashboard",
        },
      ],
    },
    {
      itemName: "Meu perfil",
      links: [
        {
          linkName: "Gerenciar Renda",
          linkHref: "/user/incoming",
        },
        {
          linkName: "Alterar dados cadastrais",
          linkHref: "/user/profile",
        },
        {
          linkName: "Preferências",
          linkHref: "/user/preferences",
        },
      ],
    },
  ];

  return (
    <SideMenu sideMenuItems={links}>
      <AdminPageLink />
    </SideMenu>
  );
}
