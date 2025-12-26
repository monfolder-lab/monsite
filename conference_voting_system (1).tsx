import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, Plus, Trash2, ThumbsUp, Users, Mic } from 'lucide-react';

const ConferenceVotingSystem = () => {
  const [activeTab, setActiveTab] = useState('votes');
  const [themes, setThemes] = useState([
    { id: 1, theme: "Intelligence Artificielle et Éthique", votes: 0, voters: [] },
    { id: 2, theme: "Développement Durable en Entreprise", votes: 0, voters: [] },
    { id: 3, theme: "Innovation dans le Management", votes: 0, voters: [] }
  ]);
  const [speakers, setSpeakers] = useState([]);
  const [moderators, setModerators] = useState([]);
  const [newTheme, setNewTheme] = useState('');
  const [userName, setUserName] = useState('');
  const [isNameSet, setIsNameSet] = useState(false);
  const [hasVoted, setHasVoted] = useState({});
  
  const [speakerForm, setSpeakerForm] = useState({
    firstName: '',
    lastName: '',
    status: 'sera_contacte'
  });
  
  const [moderatorForm, setModeratorForm] = useState({
    firstName: '',
    lastName: '',
    specialty: '',
    type: 'interne'
  });

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  const addTheme = () => {
    if (newTheme.trim()) {
      setThemes([...themes, { 
        id: Date.now(), 
        theme: newTheme.trim(), 
        votes: 0,
        voters: []
      }]);
      setNewTheme('');
    }
  };

  const deleteTheme = (id) => {
    setThemes(themes.filter(t => t.id !== id));
    const newHasVoted = { ...hasVoted };
    delete newHasVoted[id];
    setHasVoted(newHasVoted);
  };

  const vote = (id) => {
    if (hasVoted[id]) return;
    setThemes(themes.map(t => 
      t.id === id ? { ...t, votes: t.votes + 1, voters: [...t.voters, userName] } : t
    ));
    setHasVoted({ ...hasVoted, [id]: true });
  };

  const addSpeaker = () => {
    if (speakerForm.firstName.trim() && speakerForm.lastName.trim()) {
      setSpeakers([...speakers, {
        id: Date.now(),
        ...speakerForm
      }]);
      setSpeakerForm({
        firstName: '',
        lastName: '',
        status: 'sera_contacte'
      });
    }
  };

  const deleteSpeaker = (id) => {
    setSpeakers(speakers.filter(s => s.id !== id));
  };

  const updateSpeakerStatus = (id, newStatus) => {
    setSpeakers(speakers.map(s => 
      s.id === id ? { ...s, status: newStatus } : s
    ));
  };

  const addModerator = () => {
    if (moderatorForm.firstName.trim() && moderatorForm.lastName.trim() && moderatorForm.specialty.trim()) {
      setModerators([...moderators, {
        id: Date.now(),
        ...moderatorForm
      }]);
      setModeratorForm({
        firstName: '',
        lastName: '',
        specialty: '',
        type: 'interne'
      });
    }
  };

  const deleteModerator = (id) => {
    setModerators(moderators.filter(m => m.id !== id));
  };

  const updateModeratorType = (id, newType) => {
    setModerators(moderators.map(m => 
      m.id === id ? { ...m, type: newType } : m
    ));
  };

  const totalVotes = themes.reduce((sum, t) => sum + t.votes, 0);
  const sortedThemes = [...themes].sort((a, b) => b.votes - a.votes);

  const getStatusColor = (status) => {
    const colors = {
      'sera_contacte': 'bg-gray-100 text-gray-700 border-gray-300',
      'en_attente': 'bg-yellow-100 text-yellow-700 border-yellow-300',
      'confirme': 'bg-green-100 text-green-700 border-green-300'
    };
    return colors[status];
  };

  const exportToCSV = () => {
    let csv = '';
    csv += 'VOTES DES THEMES\n';
    csv += 'Theme,Nombre de votes,Pourcentage,Votants\n';
    themes.forEach(t => {
      csv += `"${t.theme}",${t.votes},${totalVotes > 0 ? ((t.votes / totalVotes) * 100).toFixed(1) : 0}%,"${t.voters.join(', ')}"\n`;
    });
    
    csv += '\n\nORATEURS\n';
    csv += 'Prenom,Nom,Statut\n';
    speakers.forEach(s => {
      const statusLabels = {
        'sera_contacte': 'Sera contacte prochainement',
        'en_attente': 'En attente de reponse',
        'confirme': 'Confirme'
      };
      csv += `${s.firstName},${s.lastName},"${statusLabels[s.status]}"\n`;
    });
    
    csv += '\n\nMODERATEURS\n';
    csv += 'Prenom,Nom,Specialite,Type\n';
    moderators.forEach(m => {
      csv += `${m.firstName},${m.lastName},"${m.specialty}",${m.type}\n`;
    });
    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'conference_complete.csv';
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        {!isNameSet && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">👤 Bienvenue !</h2>
              <p className="text-gray-600 mb-6">Veuillez entrer votre nom pour participer</p>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && userName.trim() && setIsNameSet(true)}
                placeholder="Votre nom ou prénom"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                autoFocus
              />
              <button
                onClick={() => userName.trim() && setIsNameSet(true)}
                disabled={!userName.trim()}
                className={`w-full py-3 rounded-lg font-medium transition ${
                  userName.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Commencer
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">🎤 Gestion de Conférence</h1>
              <p className="text-gray-600 mt-2">Connecté en tant que : <span className="font-semibold text-blue-600">{userName}</span></p>
            </div>
            <button onClick={exportToCSV} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
              <Download size={20} />
              Exporter (CSV)
            </button>
          </div>
        </div>

        <div className="bg-white rounded-t-2xl shadow-xl">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('votes')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition ${
                activeTab === 'votes' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <ThumbsUp size={20} />
              Vote des Thèmes
            </button>
            <button
              onClick={() => setActiveTab('speakers')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition ${
                activeTab === 'speakers' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Users size={20} />
              Orateurs
            </button>
            <button
              onClick={() => setActiveTab('moderators')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition ${
                activeTab === 'moderators' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Mic size={20} />
              Modérateurs
            </button>
          </div>
        </div>

        {activeTab === 'votes' && (
          <div>
            <div className="bg-white rounded-b-2xl shadow-xl p-8 mb-8">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                <p className="text-gray-700"><strong>Total des votes :</strong> {totalVotes} vote{totalVotes !== 1 ? 's' : ''}</p>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-700 mb-3">Proposer un nouveau thème</h2>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newTheme}
                    onChange={(e) => setNewTheme(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTheme()}
                    placeholder="Ex: Transformation digitale des organisations"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button onClick={addTheme} className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                    <Plus size={20} />
                    Ajouter
                  </button>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Thèmes proposés</h2>
                <div className="space-y-3">
                  {themes.map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-800">{t.theme}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {t.votes} vote{t.votes !== 1 ? 's' : ''} 
                          {totalVotes > 0 && ` (${((t.votes / totalVotes) * 100).toFixed(1)}%)`}
                        </p>
                        {t.voters.length > 0 && (
                          <p className="text-xs text-gray-500 mt-1">Votants : {t.voters.join(', ')}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => vote(t.id)}
                          disabled={hasVoted[t.id]}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                            hasVoted[t.id] ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'
                          }`}
                        >
                          <ThumbsUp size={18} />
                          {hasVoted[t.id] ? 'Voté' : 'Voter'}
                        </button>
                        <button onClick={() => deleteTheme(t.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Résultats par thème</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={sortedThemes}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="theme" angle={-45} textAnchor="end" height={120} interval={0} tick={{ fontSize: 12 }} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="votes" fill="#3b82f6" name="Nombre de votes" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">🥧 Répartition des votes</h2>
                {totalVotes > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={themes.filter(t => t.votes > 0)} dataKey="votes" nameKey="theme" cx="50%" cy="50%" outerRadius={100} label={(entry) => `${entry.theme}: ${entry.votes}`}>
                        {themes.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-gray-500">Aucun vote pour le moment</div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">🏆 Classement des thèmes</h2>
              <div className="space-y-3">
                {sortedThemes.map((t, index) => (
                  <div
                    key={t.id}
                    className={`flex items-center gap-4 p-4 rounded-lg ${
                      index === 0 ? 'bg-yellow-50 border-2 border-yellow-400' :
                      index === 1 ? 'bg-gray-50 border-2 border-gray-400' :
                      index === 2 ? 'bg-orange-50 border-2 border-orange-400' :
                      'bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="text-3xl font-bold text-gray-400 w-12 text-center">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{t.theme}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">{t.votes}</p>
                      <p className="text-sm text-gray-600">{totalVotes > 0 ? `${((t.votes / totalVotes) * 100).toFixed(1)}%` : '0%'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'speakers' && (
          <div className="bg-white rounded-b-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">👨‍🏫 Gestion des Orateurs</h2>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Ajouter un orateur</h3>
              <div className="grid md:grid-cols-4 gap-4">
                <input
                  type="text"
                  value={speakerForm.firstName}
                  onChange={(e) => setSpeakerForm({...speakerForm, firstName: e.target.value})}
                  placeholder="Prénom"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  value={speakerForm.lastName}
                  onChange={(e) => setSpeakerForm({...speakerForm, lastName: e.target.value})}
                  placeholder="Nom"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <select
                  value={speakerForm.status}
                  onChange={(e) => setSpeakerForm({...speakerForm, status: e.target.value})}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="sera_contacte">Sera contacté prochainement</option>
                  <option value="en_attente">En attente de réponse</option>
                  <option value="confirme">Confirmé</option>
                </select>
                <button onClick={addSpeaker} className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                  <Plus size={20} />
                  Ajouter
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {speakers.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Aucun orateur ajouté pour le moment</p>
              ) : (
                speakers.map((speaker) => (
                  <div key={speaker.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 text-lg">{speaker.firstName} {speaker.lastName}</h3>
                      <div className="mt-2">
                        <select
                          value={speaker.status}
                          onChange={(e) => updateSpeakerStatus(speaker.id, e.target.value)}
                          className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(speaker.status)}`}
                        >
                          <option value="sera_contacte">Sera contacté prochainement</option>
                          <option value="en_attente">En attente de réponse</option>
                          <option value="confirme">Confirmé</option>
                        </select>
                      </div>
                    </div>
                    <button onClick={() => deleteSpeaker(speaker.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {speakers.length > 0 && (
              <div className="mt-8 grid md:grid-cols-3 gap-4">
                <div className="bg-gray-100 p-4 rounded-lg text-center">
                  <p className="text-gray-600 text-sm">Sera contacté</p>
                  <p className="text-3xl font-bold text-gray-800">{speakers.filter(s => s.status === 'sera_contacte').length}</p>
                </div>
                <div className="bg-yellow-100 p-4 rounded-lg text-center">
                  <p className="text-yellow-700 text-sm">En attente</p>
                  <p className="text-3xl font-bold text-yellow-800">{speakers.filter(s => s.status === 'en_attente').length}</p>
                </div>
                <div className="bg-green-100 p-4 rounded-lg text-center">
                  <p className="text-green-700 text-sm">Confirmés</p>
                  <p className="text-3xl font-bold text-green-800">{speakers.filter(s => s.status === 'confirme').length}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'moderators' && (
          <div className="bg-white rounded-b-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">🎙️ Gestion des Modérateurs</h2>
            
            <div className="bg-purple-50 p-6 rounded-lg mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Ajouter un modérateur</h3>
              <div className="grid md:grid-cols-5 gap-4">
                <input
                  type="text"
                  value={moderatorForm.firstName}
                  onChange={(e) => setModeratorForm({...moderatorForm, firstName: e.target.value})}
                  placeholder="Prénom"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <input
                  type="text"
                  value={moderatorForm.lastName}
                  onChange={(e) => setModeratorForm({...moderatorForm, lastName: e.target.value})}
                  placeholder="Nom"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <input
                  type="text"
                  value={moderatorForm.specialty}
                  onChange={(e) => setModeratorForm({...moderatorForm, specialty: e.target.value})}
                  placeholder="Spécialité"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <select
                  value={moderatorForm.type}
                  onChange={(e) => setModeratorForm({...moderatorForm, type: e.target.value})}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="interne">Interne</option>
                  <option value="docteur_junior">Docteur Junior</option>
                  <option value="cca_assistant">CCA/Assistant</option>
                  <option value="ph">PH</option>
                </select>
                <button onClick={addModerator} className="flex items-center justify-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition font-medium">
                  <Plus size={20} />
                  Ajouter
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {moderators.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Aucun modérateur ajouté pour le moment</p>
              ) : (
                moderators.map((moderator) => (
                  <div key={moderator.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 text-lg">{moderator.firstName} {moderator.lastName}</h3>
                      <p className="text-gray-600 mt-1">Spécialité : {moderator.specialty}</p>
                      <div className="mt-2">
                        <select
                          value={moderator.type}
                          onChange={(e) => updateModeratorType(moderator.id, e.target.value)}
                          className="px-3 py-1 rounded-full text-sm font-medium border bg-purple-100 text-purple-700 border-purple-300"
                        >
                          <option value="interne">Interne</option>
                          <option value="docteur_junior">Docteur Junior</option>
                          <option value="cca_assistant">CCA/Assistant</option>
                          <option value="ph">PH</option>
                        </select>
                      </div>
                    </div>
                    <button onClick={() => deleteModerator(moderator.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {moderators.length > 0 && (
              <div className="mt-8 grid md:grid-cols-4 gap-4">
                <div className="bg-purple-100 p-4 rounded-lg text-center">
                  <p className="text-purple-700 text-sm">Internes</p>
                  <p className="text-3xl font-bold text-purple-800">{moderators.filter(m => m.type === 'interne').length}</p>
                </div>
                <div className="bg-blue-100 p-4 rounded-lg text-center">
                  <p className="text-blue-700 text-sm">Docteur Junior</p>
                  <p className="text-3xl font-bold text-blue-800">{moderators.filter(m => m.type === 'docteur_junior').length}</p>
                </div>
                <div className="bg-indigo-100 p-4 rounded-lg text-center">
                  <p className="text-indigo-700 text-sm">CCA/Assistant</p>
                  <p className="text-3xl font-bold text-indigo-800">{moderators.filter(m => m.type === 'cca_assistant').length}</p>
                </div>
                <div className="bg-pink-100 p-4 rounded-lg text-center">
                  <p className="text-pink-700 text-sm">PH</p>
                  <p className="text-3xl font-bold text-pink-800">{moderators.filter(m => m.type === 'ph').length}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConferenceVotingSystem;