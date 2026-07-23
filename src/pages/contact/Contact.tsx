import {
  MapPinIcon,
  PaperPlaneRightIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import { ToastAlerta } from "../../utils/ToastAlerta";
import { useState } from "react";

function Contact() {
  const phoneNumber = "5511970703567";
  const message = "Olá! Acessei seu portfólio e gostaria de conversar.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const seuEmail = "lilianraiany@gmail.com";

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`https://formsubmit.co/${seuEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          _captcha: "false", // Desativa o captcha no modo AJAX
        }),
      });

      if (response.ok) {
        ToastAlerta("Mensagem enviada com sucesso!", "sucesso");

        setFormData({ name: "", email: "", subject: "", message: "" });
        window.location.href = "#hero";
      } else {
        ToastAlerta("Erro na resposta do servidor", "erro");
      }
    } catch (error) {
      ToastAlerta("Ops! Houve um problema ao enviar seu e-mail.", "erro");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="w-full bg-pumpkin-spice-1000 text-zinc-100 py-20"
      >
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="col-span-1 md:col-span-5 space-y-6">
            <div>
              <span className="text-pumpkin-spice-500 font-mono text-sm tracking-wider uppercase block mb-1">
                Vamos conversar?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100">
                Contato
              </h2>
              <div className="h-1 w-12 bg-pumpkin-spice-500 rounded mt-2"></div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Sinta-se à vontade para me mandar uma mensagem direta no WhatsApp
              ou preencher o formulário ao lado para falar sobre oportunidades,
              projetos ou apenas trocar uma ideia sobre tecnologia!
            </p>

            <div className="space-y-4 pt-4">
              {/* Card Localização */}
              <div className="flex items-center gap-4 p-4 bg-pumpkin-spice-1050 border border-zinc-800 rounded-xl">
                <div className="p-2.5 bg-pumpkin-spice-500/10 rounded-lg text-pumpkin-spice-500">
                  <MapPinIcon size={22} weight="bold" />
                </div>
                <div>
                  <h4 className="text-zinc-400 text-xs font-semibold uppercase">
                    Localização
                  </h4>
                  <p className="text-zinc-200 text-sm font-medium">
                    São Paulo, SP - Brasil
                  </p>
                </div>
              </div>

              {/* Card WhatsApp Interativo */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-pumpkin-spice-1050 border border-zinc-800 hover:border-emerald-500/40 rounded-xl transition-all duration-300 group cursor-pointer block"
              >
                <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-500 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-colors">
                  <WhatsappLogoIcon size={22} weight="bold" />
                </div>
                <div>
                  <h4 className="text-zinc-400 text-xs font-semibold uppercase">
                    Mensagem Direta
                  </h4>
                  <p className="text-zinc-200 text-sm font-medium group-hover:text-emerald-400 transition-colors">
                    Conversar no WhatsApp
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-7 bg-pumpkin-spice-1050 border border-zinc-800 rounded-xl p-6 sm:p-8 shadow-lg">
            {/* 4. Trocamos o action pela nossa função onSubmit */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Campo Nome */}
                <div className="space-y-1">
                  <label
                    htmlFor="name"
                    className="text-zinc-400 text-xs font-semibold uppercase"
                  >
                    Seu Nome
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ex: Maria Silva"
                    className="w-full bg-pumpkin-spice-1000 border border-zinc-700 focus:border-pumpkin-spice-500 text-zinc-100 rounded-lg px-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>

                {/* Campo E-mail */}
                <div className="space-y-1">
                  <label
                    htmlFor="email"
                    className="text-zinc-400 text-xs font-semibold uppercase"
                  >
                    Seu E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Ex: maria@email.com"
                    className="w-full bg-pumpkin-spice-1000 border border-zinc-700 focus:border-pumpkin-spice-500 text-zinc-100 rounded-lg px-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Campo Assunto */}
              <div className="space-y-1">
                <label
                  htmlFor="subject"
                  className="text-zinc-400 text-xs font-semibold uppercase"
                >
                  Assunto
                </label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Ex: Oportunidade de Emprego / Parceria"
                  className="w-full bg-pumpkin-spice-1000 border border-zinc-700 focus:border-pumpkin-spice-500 text-zinc-100 rounded-lg px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>

              {/* Campo Mensagem */}
              <div className="space-y-1">
                <label
                  htmlFor="message"
                  className="text-zinc-400 text-xs font-semibold uppercase"
                >
                  Mensagem
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Escreva sua mensagem aqui..."
                  className="w-full bg-pumpkin-spice-1000 border border-zinc-700 focus:border-pumpkin-spice-500 text-zinc-100 rounded-lg px-4 py-3 text-sm outline-none transition-colors resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-pumpkin-spice-500 hover:bg-pumpkin-spice-400 disabled:bg-pumpkin-spice-800 disabled:text-zinc-500 text-zinc-950 font-bold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:-translate-y-0.5 disabled:translate-y-0 cursor-pointer mt-2"
              >
                <span>{loading ? "Enviando..." : "Enviar E-mail"}</span>
                <PaperPlaneRightIcon size={18} weight="bold" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
