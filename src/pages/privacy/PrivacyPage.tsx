import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui";
import { siteConfig } from "@/config/site";

export function PrivacyPage() {
  return (
    <PageLayout className="max-w-4xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">
        Privacidade e transparência
      </p>
      <h1 className="mt-3 text-4xl font-bold">Política de Privacidade</h1>
      <p className="mt-4 text-muted-foreground">Versão de 31 de julho de 2026.</p>
      <Card className="mt-8 space-y-7" padding="lg">
        <section>
          <h2 className="text-xl font-semibold">1. Quem trata os dados</h2>
          <p className="mt-2 text-muted-foreground">
            Marcos Rantigueri, responsável pela RanTech Soluções Digitais em São
            Paulo/SP, é o controlador dos dados coletados neste site. O canal de contato
            é{" "}
            <a
              className="text-brand underline"
              href={`mailto:${siteConfig.contact.email}`}
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">2. Dados coletados</h2>
          <p className="mt-2 text-muted-foreground">
            No diagnóstico coletamos nome, empresa, WhatsApp, e-mail opcional,
            respostas, resultado, origem da visita e consentimento. Medidas técnicas
            podem processar temporariamente informações de rede sem armazenar o IP em
            formato legível.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">3. Finalidades e base legal</h2>
          <p className="mt-2 text-muted-foreground">
            Usamos os dados para gerar o resultado solicitado, registrar o lead,
            responder ao contato, recomendar soluções e proteger o serviço contra abuso.
            O tratamento se apoia no consentimento e nas providências solicitadas pelo
            titular antes de eventual contratação.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">4. Armazenamento e compartilhamento</h2>
          <p className="mt-2 text-muted-foreground">
            Os dados ficam hospedados no Supabase e podem transitar pela infraestrutura
            de publicação da Vercel. Caso a proteção Cloudflare Turnstile seja ativada,
            dados técnicos mínimos também poderão ser processados para prevenir abuso.
            Não vendemos dados pessoais. O acesso é restrito à operação da RanTech e a
            fornecedores necessários.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">5. Retenção</h2>
          <p className="mt-2 text-muted-foreground">
            Leads sem relação comercial ativa serão revisados para exclusão ou
            anonimização após 12 meses, salvo obrigação legal, exercício regular de
            direitos ou novo consentimento.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">6. Seus direitos</h2>
          <p className="mt-2 text-muted-foreground">
            Você pode solicitar confirmação, acesso, correção, portabilidade,
            anonimização, bloqueio, eliminação, informações sobre compartilhamento ou
            revogação do consentimento pelo e-mail informado acima.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">7. Cookies e medição</h2>
          <p className="mt-2 text-muted-foreground">
            A versão atual não ativa ferramentas publicitárias sem configuração e
            revisão prévias. Caso analytics ou pixels sejam ativados, esta política e os
            controles de consentimento serão atualizados antes da publicação.
          </p>
        </section>
      </Card>
      <p className="mt-6 text-sm text-muted-foreground">
        Esta política poderá ser atualizada quando novos recursos ou fornecedores forem
        adicionados ao serviço.
      </p>
    </PageLayout>
  );
}
