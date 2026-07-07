export const MOCK_USER = {
id: 1, prenom:"Système", nom:"Admin",
email:"admin@guardia.tn", role:"ADMIN"
};

export const CHAUFFEURS = [
{ id:1, prenom:"Ali",    nom:"Mansouri",  vehicule:"Toyota Corolla TU-1234",  tel:"+216 22 345 678", depuis:"2021-01-15", sinistres:5,  score:74, actif:true,  lat:36.8065, lng:10.1815 },
{ id:2, prenom:"Sami",   nom:"Chaari",    vehicule:"VW Golf RS-5678",         tel:"+216 55 678 901", depuis:"2019-06-10", sinistres:2,  score:32, actif:true,  lat:34.7400, lng:10.7600 },
{ id:3, prenom:"Khaled", nom:"Ben Salah", vehicule:"Peugeot 301 SF-9012",     tel:"+216 98 234 567", depuis:"2022-03-20", sinistres:1,  score:18, actif:true,  lat:35.8245, lng:10.6346 },
{ id:4, prenom:"Ahmed",  nom:"Trabelsi",  vehicule:"Renault Clio SU-3456",    tel:"+216 20 111 222", depuis:"2020-09-01", sinistres:8,  score:91, actif:false, lat:36.3682, lng:9.5375  },
{ id:5, prenom:"Fatma",  nom:"Ayari",     vehicule:"Hyundai i10 NB-7890",     tel:"+216 50 999 888", depuis:"2023-01-05", sinistres:0,  score:9,  actif:true,  lat:36.4513, lng:10.7357 },
{ id:6, prenom:"Youssef",nom:"Hammami",   vehicule:"Kia Picanto KB-3344",     tel:"+216 77 123 456", depuis:"2021-07-20", sinistres:3,  score:55, actif:true,  lat:36.1913, lng:9.5590  },
];

export const SINISTRES = [
{ id:1, ref:"GRD-001", chauffeurId:1, chauffeur:"Ali Mansouri",   date:"2025-06-12", type:"Collision",   gravite:"Grave",    lieu:"Route GP1",         ville:"Tunis",    statut:"EN_COURS", cout:4200,  score:82, suspect:false, lat:36.8065, lng:10.1815 },
{ id:2, ref:"GRD-002", chauffeurId:2, chauffeur:"Sami Chaari",    date:"2025-06-10", type:"Vol partiel", gravite:"Modérée",  lieu:"Parking Bourguiba", ville:"Sfax",     statut:"RESOLU",   cout:1500,  score:41, suspect:false, lat:34.7400, lng:10.7600 },
{ id:3, ref:"GRD-003", chauffeurId:4, chauffeur:"Ahmed Trabelsi", date:"2025-06-08", type:"Collision",   gravite:"Critique", lieu:"Autoroute A1",      ville:"Sousse",   statut:"EN_COURS", cout:12000, score:94, suspect:true,  lat:35.8245, lng:10.6346 },
{ id:4, ref:"GRD-004", chauffeurId:1, chauffeur:"Ali Mansouri",   date:"2025-05-30", type:"Bris glace",  gravite:"Faible",   lieu:"Zone Industrielle",  ville:"Bizerte",  statut:"RESOLU",   cout:350,   score:21, suspect:false, lat:37.2746, lng:9.8741  },
{ id:5, ref:"GRD-005", chauffeurId:3, chauffeur:"Khaled Ben Salah",date:"2025-05-25",type:"Dommage tiers",gravite:"Modérée", lieu:"Rue de Marseille",  ville:"Tunis",    statut:"NOUVEAU",  cout:2800,  score:37, suspect:false, lat:36.8200, lng:10.1900 },
{ id:6, ref:"GRD-006", chauffeurId:6, chauffeur:"Youssef Hammami",date:"2025-05-20", type:"Collision",   gravite:"Grave",    lieu:"Route nationale 4", ville:"Kairouan", statut:"EN_COURS", cout:6500,  score:63, suspect:false, lat:35.6784, lng:10.0963 },
{ id:7, ref:"GRD-007", chauffeurId:4, chauffeur:"Ahmed Trabelsi", date:"2025-05-15", type:"Vol partiel", gravite:"Modérée",  lieu:"Centre commercial",  ville:"Sfax",     statut:"REJETE",   cout:800,   score:88, suspect:true,  lat:34.7500, lng:10.7700 },
];

export const MONTHLY_DATA = [
{ mois:"Jan", sinistres:12, cout:18400, prevus:null },
{ mois:"Fév", sinistres:19, cout:27600, prevus:null },
{ mois:"Mar", sinistres:15, cout:21000, prevus:null },
{ mois:"Avr", sinistres:22, cout:34500, prevus:null },
{ mois:"Mai", sinistres:18, cout:26800, prevus:null },
{ mois:"Jun", sinistres:25, cout:38200, prevus:null },
{ mois:"Jul", sinistres:null, cout:null, prevus:23 },
{ mois:"Aoû", sinistres:null, cout:null, prevus:27 },
{ mois:"Sep", sinistres:null, cout:null, prevus:20 },
];

export const TYPE_DATA = [
{ name:"Collision", value:42, fill:"#3B82F6" },
{ name:"Vol partiel", value:18, fill:"#F59E0B" },
{ name:"Bris de glace", value:22, fill:"#10B981" },
{ name:"Dommage tiers", value:18, fill:"#EF4444" },
];

export const RISK_FACTORS = [
{ factor:"Sinistres répétés",   score:72 },
{ factor:"Zone géographique",   score:67 },
{ factor:"Heure nocturne",      score:54 },
{ factor:"Conditions météo",    score:41 },
{ factor:"Ancienneté < 1 an",   score:38 },
];

export const MOCK_CREDENTIALS = [
{ email:"admin@guardia.tn",         password:"admin123",  role:"ADMIN",        prenom:"Système",  nom:"Admin"   },
{ email:"gestionnaire@guardia.tn",  password:"123456",    role:"GESTIONNAIRE", prenom:"Karim",    nom:"Belhadj" },
{ email:"chauffeur@guardia.tn",     password:"123456",    role:"CHAUFFEUR",    prenom:"Ali",      nom:"Mansouri"},
];
