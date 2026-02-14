export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">À propos de ParkViz</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Notre mission</h2>
          <p className="text-gray-600 mb-4">
            ParkViz a été créée avec une mission simple : résoudre le problème majeur du stationnement dans les zones à forte densité comme les centres commerciaux, stades et aéroports.
          </p>
          <p className="text-gray-600">
            Nous croyons que trouver une place de parking ne devrait pas être une source de stress. C'est pourquoi nous avons développé une plateforme intelligente qui simplifie la recherche, la réservation et le paiement du stationnement.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Notre vision</h2>
          <p className="text-gray-600 mb-4">
            Nous envisageons un avenir où le stationnement est géré de manière intelligente et efficace, réduisant le temps perdu, la pollution et le stress des conducteurs.
          </p>
          <p className="text-gray-600">
            Grâce à la technologie et à l'innovation, nous transformons l'expérience du stationnement pour tous les utilisateurs, des conducteurs aux exploitants de parking.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 p-8 rounded-lg mb-12">
        <h2 className="text-2xl font-bold mb-6">Nos valeurs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-2">Innovation</h3>
            <p className="text-gray-600">Nous utilisons les dernières technologies pour offrir les meilleures solutions.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Transparence</h3>
            <p className="text-gray-600">Nos tarifs et services sont clairs et sans frais cachés.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Durabilité</h3>
            <p className="text-gray-600">Nous réduisons la pollution en optimisant la gestion du stationnement.</p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">Notre équipe</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4"></div>
              <h3 className="font-bold mb-2">Équipe {i}</h3>
              <p className="text-gray-600 text-sm">Expert en {['développement', 'design', 'marketing', 'opérations'][i-1]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
