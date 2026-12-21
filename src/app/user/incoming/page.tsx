import Container from "@/components/Container";
import Header from "@/components/Header";
import IncomingForm from "@/components/IncomingForm";
import MainContentWrapper from "@/components/MainContentWrapper";
import UserSideMenu from "@/components/UserSideMenu";
import { requireAuthenticatedUser } from "@/lib/api-server";

export default async function IncomingPage() {
  const user = await requireAuthenticatedUser();

  return (
    <>
      <Header />
      <Container className="pl-0 lg:pl-0 py-0 lg:py-0">
        <UserSideMenu />

        <MainContentWrapper>
          <p className="text-sm">
            Registre ou atualize o valor da sua renda mensal
          </p>

          <IncomingForm userId={user.id} />
        </MainContentWrapper>
      </Container>
    </>
  );
}
