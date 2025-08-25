import { Sprout, Flame, FlaskConical, Hand } from "lucide-react";

export default function ProcessSection() {
  const processSteps = [
    {
      icon: <Sprout className="w-10 h-10" />,
      title: "Відбір інгредієнтів",
      description: "Ретельний підбір натуральних восків, олій та ароматів"
    },
    {
      icon: <Flame className="w-10 h-10" />,
      title: "Плавлення воску",
      description: "Обережне нагрівання та змішування компонентів"
    },
    {
      icon: <FlaskConical className="w-10 h-10" />,
      title: "Додавання ароматів",
      description: "Створення унікальних композицій ароматичних олій"
    },
    {
      icon: <Hand className="w-10 h-10" />,
      title: "Формування",
      description: "Заливання в форми та остаточне оздоблення"
    }
  ];

  const features = [
    {
      title: "Час горіння до 40 годин",
      description: "Довготривале використання завдяки якісному воску"
    },
    {
      title: "Рівномірне горіння",
      description: "Спеціально підібраний гніт для ідеального полум'я"
    },
    {
      title: "Безпечні матеріали",
      description: "Тільки натуральні компоненти без шкідливих речовин"
    }
  ];

  return (
    <section id="process" className="py-20 bg-off-white" data-testid="process-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-brown-warm mb-4" data-testid="process-title">
            Процес створення
          </h2>
          <p className="text-xl text-brown-light max-w-2xl mx-auto" data-testid="process-description">
            Від ідеї до готової свічки - кожен етап продуманий до дрібниць
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center group" data-testid={`process-step-${index}`}>
              <div className="bg-cream-warm p-8 rounded-3xl mb-6 group-hover:bg-rose-warm transition-colors duration-300">
                <div className="text-rose-warm group-hover:text-white transition-colors duration-300">
                  {step.icon}
                </div>
              </div>
              <h3 className="font-display text-xl font-semibold text-brown-warm mb-3">
                {step.title}
              </h3>
              <p className="text-brown-light">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-cream-warm rounded-3xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-3xl font-bold text-brown-warm mb-4" data-testid="features-title">
                Особливості наших свічок
              </h3>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3" data-testid={`feature-${index}`}>
                    <div className="w-6 h-6 rounded-full bg-rose-warm flex items-center justify-center mt-1 flex-shrink-0">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-brown-warm">{feature.title}</h4>
                      <p className="text-brown-light">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="/attached_assets/generated_images/Candles_in_home_interior_f1d88da9.png" 
                alt="Різноманітність свічок" 
                className="rounded-2xl shadow-xl w-full h-auto"
                data-testid="features-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
