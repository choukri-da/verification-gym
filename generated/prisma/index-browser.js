
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 6.6.0
 * Query Engine version: f676762280b54cd07c770017ed3711ddde35f37a
 */
Prisma.prismaVersion = {
  client: "6.6.0",
  engine: "f676762280b54cd07c770017ed3711ddde35f37a"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.AdherentScalarFieldEnum = {
  id_adherent: 'id_adherent',
  nom: 'nom',
  prenom: 'prenom',
  email: 'email',
  password: 'password',
  age: 'age',
  gender: 'gender',
  role: 'role',
  next_adherent_inbody_rdv: 'next_adherent_inbody_rdv',
  inscription_status: 'inscription_status'
};

exports.Prisma.Adherent_sportScalarFieldEnum = {
  id_sport: 'id_sport',
  id: 'id',
  id_adherent: 'id_adherent',
  nbr_sceances: 'nbr_sceances'
};

exports.Prisma.SportScalarFieldEnum = {
  id_sport: 'id_sport',
  Name: 'Name'
};

exports.Prisma.DietScalarFieldEnum = {
  id: 'id',
  id_adherent: 'id_adherent',
  id_food: 'id_food',
  meal_type: 'meal_type',
  Date: 'Date'
};

exports.Prisma.InBodyScalarFieldEnum = {
  id: 'id',
  id_adherent: 'id_adherent',
  poids: 'poids',
  masse_musculaire: 'masse_musculaire',
  masse_grasse: 'masse_grasse',
  score: 'score',
  date: 'date',
  time: 'time',
  id_doctor: 'id_doctor'
};

exports.Prisma.CoachScalarFieldEnum = {
  id_coach: 'id_coach',
  nom: 'nom',
  prenom: 'prenom',
  email: 'email',
  age: 'age',
  id_sport: 'id_sport'
};

exports.Prisma.Sport_coachScalarFieldEnum = {
  id_coaching: 'id_coaching',
  id_coach: 'id_coach',
  id_sport: 'id_sport',
  id_group: 'id_group'
};

exports.Prisma.FoodScalarFieldEnum = {
  id_food: 'id_food',
  name: 'name',
  calories: 'calories',
  fat: 'fat',
  carbs: 'carbs',
  protein: 'protein'
};

exports.Prisma.GroupScalarFieldEnum = {
  id_group: 'id_group',
  group_name: 'group_name',
  id_sport: 'id_sport',
  nbr_adherent: 'nbr_adherent'
};

exports.Prisma.DoctorScalarFieldEnum = {
  id_doctor: 'id_doctor',
  nom: 'nom',
  prenom: 'prenom',
  email: 'email',
  age: 'age'
};

exports.Prisma.GroupSessionScalarFieldEnum = {
  id: 'id',
  date: 'date',
  starting_time: 'starting_time',
  ending_time: 'ending_time',
  id_group: 'id_group'
};

exports.Prisma.Adherent_groupScalarFieldEnum = {
  id: 'id',
  id_adherent: 'id_adherent',
  id_group: 'id_group',
  nbr_sceances: 'nbr_sceances'
};

exports.Prisma.ExerciseScalarFieldEnum = {
  id_exercise: 'id_exercise',
  nom: 'nom',
  muscle: 'muscle'
};

exports.Prisma.ProgramScalarFieldEnum = {
  id_program: 'id_program',
  id_adherent: 'id_adherent',
  id_exercise: 'id_exercise',
  repitions: 'repitions',
  sets: 'sets'
};

exports.Prisma.AbonnementsScalarFieldEnum = {
  id_abonnement: 'id_abonnement',
  price: 'price',
  sceances: 'sceances'
};

exports.Prisma.Sport_abonnementScalarFieldEnum = {
  id: 'id',
  id_abonnement: 'id_abonnement',
  id_sport: 'id_sport'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
  Adherent: 'Adherent',
  Adherent_sport: 'Adherent_sport',
  Sport: 'Sport',
  Diet: 'Diet',
  InBody: 'InBody',
  Coach: 'Coach',
  Sport_coach: 'Sport_coach',
  Food: 'Food',
  Group: 'Group',
  Doctor: 'Doctor',
  GroupSession: 'GroupSession',
  Adherent_group: 'Adherent_group',
  Exercise: 'Exercise',
  Program: 'Program',
  Abonnements: 'Abonnements',
  sport_abonnement: 'sport_abonnement'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }

        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
