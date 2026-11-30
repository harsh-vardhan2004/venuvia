
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model OrganizerProfile
 * 
 */
export type OrganizerProfile = $Result.DefaultSelection<Prisma.$OrganizerProfilePayload>
/**
 * Model OrganizerMember
 * 
 */
export type OrganizerMember = $Result.DefaultSelection<Prisma.$OrganizerMemberPayload>
/**
 * Model PayoutRecord
 * 
 */
export type PayoutRecord = $Result.DefaultSelection<Prisma.$PayoutRecordPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more OrganizerProfiles
 * const organizerProfiles = await prisma.organizerProfile.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more OrganizerProfiles
   * const organizerProfiles = await prisma.organizerProfile.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.organizerProfile`: Exposes CRUD operations for the **OrganizerProfile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrganizerProfiles
    * const organizerProfiles = await prisma.organizerProfile.findMany()
    * ```
    */
  get organizerProfile(): Prisma.OrganizerProfileDelegate<ExtArgs>;

  /**
   * `prisma.organizerMember`: Exposes CRUD operations for the **OrganizerMember** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrganizerMembers
    * const organizerMembers = await prisma.organizerMember.findMany()
    * ```
    */
  get organizerMember(): Prisma.OrganizerMemberDelegate<ExtArgs>;

  /**
   * `prisma.payoutRecord`: Exposes CRUD operations for the **PayoutRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PayoutRecords
    * const payoutRecords = await prisma.payoutRecord.findMany()
    * ```
    */
  get payoutRecord(): Prisma.PayoutRecordDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    OrganizerProfile: 'OrganizerProfile',
    OrganizerMember: 'OrganizerMember',
    PayoutRecord: 'PayoutRecord'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "organizerProfile" | "organizerMember" | "payoutRecord"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      OrganizerProfile: {
        payload: Prisma.$OrganizerProfilePayload<ExtArgs>
        fields: Prisma.OrganizerProfileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrganizerProfileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrganizerProfileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload>
          }
          findFirst: {
            args: Prisma.OrganizerProfileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrganizerProfileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload>
          }
          findMany: {
            args: Prisma.OrganizerProfileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload>[]
          }
          create: {
            args: Prisma.OrganizerProfileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload>
          }
          createMany: {
            args: Prisma.OrganizerProfileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrganizerProfileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload>[]
          }
          delete: {
            args: Prisma.OrganizerProfileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload>
          }
          update: {
            args: Prisma.OrganizerProfileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload>
          }
          deleteMany: {
            args: Prisma.OrganizerProfileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrganizerProfileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OrganizerProfileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerProfilePayload>
          }
          aggregate: {
            args: Prisma.OrganizerProfileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrganizerProfile>
          }
          groupBy: {
            args: Prisma.OrganizerProfileGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrganizerProfileGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrganizerProfileCountArgs<ExtArgs>
            result: $Utils.Optional<OrganizerProfileCountAggregateOutputType> | number
          }
        }
      }
      OrganizerMember: {
        payload: Prisma.$OrganizerMemberPayload<ExtArgs>
        fields: Prisma.OrganizerMemberFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrganizerMemberFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrganizerMemberFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload>
          }
          findFirst: {
            args: Prisma.OrganizerMemberFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrganizerMemberFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload>
          }
          findMany: {
            args: Prisma.OrganizerMemberFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload>[]
          }
          create: {
            args: Prisma.OrganizerMemberCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload>
          }
          createMany: {
            args: Prisma.OrganizerMemberCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrganizerMemberCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload>[]
          }
          delete: {
            args: Prisma.OrganizerMemberDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload>
          }
          update: {
            args: Prisma.OrganizerMemberUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload>
          }
          deleteMany: {
            args: Prisma.OrganizerMemberDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrganizerMemberUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OrganizerMemberUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizerMemberPayload>
          }
          aggregate: {
            args: Prisma.OrganizerMemberAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrganizerMember>
          }
          groupBy: {
            args: Prisma.OrganizerMemberGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrganizerMemberGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrganizerMemberCountArgs<ExtArgs>
            result: $Utils.Optional<OrganizerMemberCountAggregateOutputType> | number
          }
        }
      }
      PayoutRecord: {
        payload: Prisma.$PayoutRecordPayload<ExtArgs>
        fields: Prisma.PayoutRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PayoutRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PayoutRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          findFirst: {
            args: Prisma.PayoutRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PayoutRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          findMany: {
            args: Prisma.PayoutRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>[]
          }
          create: {
            args: Prisma.PayoutRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          createMany: {
            args: Prisma.PayoutRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PayoutRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>[]
          }
          delete: {
            args: Prisma.PayoutRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          update: {
            args: Prisma.PayoutRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          deleteMany: {
            args: Prisma.PayoutRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PayoutRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PayoutRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          aggregate: {
            args: Prisma.PayoutRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayoutRecord>
          }
          groupBy: {
            args: Prisma.PayoutRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<PayoutRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.PayoutRecordCountArgs<ExtArgs>
            result: $Utils.Optional<PayoutRecordCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type OrganizerProfileCountOutputType
   */

  export type OrganizerProfileCountOutputType = {
    members: number
    payouts: number
  }

  export type OrganizerProfileCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    members?: boolean | OrganizerProfileCountOutputTypeCountMembersArgs
    payouts?: boolean | OrganizerProfileCountOutputTypeCountPayoutsArgs
  }

  // Custom InputTypes
  /**
   * OrganizerProfileCountOutputType without action
   */
  export type OrganizerProfileCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfileCountOutputType
     */
    select?: OrganizerProfileCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrganizerProfileCountOutputType without action
   */
  export type OrganizerProfileCountOutputTypeCountMembersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizerMemberWhereInput
  }

  /**
   * OrganizerProfileCountOutputType without action
   */
  export type OrganizerProfileCountOutputTypeCountPayoutsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PayoutRecordWhereInput
  }


  /**
   * Models
   */

  /**
   * Model OrganizerProfile
   */

  export type AggregateOrganizerProfile = {
    _count: OrganizerProfileCountAggregateOutputType | null
    _min: OrganizerProfileMinAggregateOutputType | null
    _max: OrganizerProfileMaxAggregateOutputType | null
  }

  export type OrganizerProfileMinAggregateOutputType = {
    id: string | null
    ownerId: string | null
    name: string | null
    slug: string | null
    description: string | null
    logoUrl: string | null
    bannerUrl: string | null
    website: string | null
    supportEmail: string | null
    supportPhone: string | null
    isVerified: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrganizerProfileMaxAggregateOutputType = {
    id: string | null
    ownerId: string | null
    name: string | null
    slug: string | null
    description: string | null
    logoUrl: string | null
    bannerUrl: string | null
    website: string | null
    supportEmail: string | null
    supportPhone: string | null
    isVerified: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrganizerProfileCountAggregateOutputType = {
    id: number
    ownerId: number
    name: number
    slug: number
    description: number
    logoUrl: number
    bannerUrl: number
    website: number
    supportEmail: number
    supportPhone: number
    isVerified: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OrganizerProfileMinAggregateInputType = {
    id?: true
    ownerId?: true
    name?: true
    slug?: true
    description?: true
    logoUrl?: true
    bannerUrl?: true
    website?: true
    supportEmail?: true
    supportPhone?: true
    isVerified?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrganizerProfileMaxAggregateInputType = {
    id?: true
    ownerId?: true
    name?: true
    slug?: true
    description?: true
    logoUrl?: true
    bannerUrl?: true
    website?: true
    supportEmail?: true
    supportPhone?: true
    isVerified?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrganizerProfileCountAggregateInputType = {
    id?: true
    ownerId?: true
    name?: true
    slug?: true
    description?: true
    logoUrl?: true
    bannerUrl?: true
    website?: true
    supportEmail?: true
    supportPhone?: true
    isVerified?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OrganizerProfileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrganizerProfile to aggregate.
     */
    where?: OrganizerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizerProfiles to fetch.
     */
    orderBy?: OrganizerProfileOrderByWithRelationInput | OrganizerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrganizerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrganizerProfiles
    **/
    _count?: true | OrganizerProfileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrganizerProfileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrganizerProfileMaxAggregateInputType
  }

  export type GetOrganizerProfileAggregateType<T extends OrganizerProfileAggregateArgs> = {
        [P in keyof T & keyof AggregateOrganizerProfile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrganizerProfile[P]>
      : GetScalarType<T[P], AggregateOrganizerProfile[P]>
  }




  export type OrganizerProfileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizerProfileWhereInput
    orderBy?: OrganizerProfileOrderByWithAggregationInput | OrganizerProfileOrderByWithAggregationInput[]
    by: OrganizerProfileScalarFieldEnum[] | OrganizerProfileScalarFieldEnum
    having?: OrganizerProfileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrganizerProfileCountAggregateInputType | true
    _min?: OrganizerProfileMinAggregateInputType
    _max?: OrganizerProfileMaxAggregateInputType
  }

  export type OrganizerProfileGroupByOutputType = {
    id: string
    ownerId: string
    name: string
    slug: string
    description: string | null
    logoUrl: string | null
    bannerUrl: string | null
    website: string | null
    supportEmail: string | null
    supportPhone: string | null
    isVerified: boolean
    createdAt: Date
    updatedAt: Date
    _count: OrganizerProfileCountAggregateOutputType | null
    _min: OrganizerProfileMinAggregateOutputType | null
    _max: OrganizerProfileMaxAggregateOutputType | null
  }

  type GetOrganizerProfileGroupByPayload<T extends OrganizerProfileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrganizerProfileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrganizerProfileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrganizerProfileGroupByOutputType[P]>
            : GetScalarType<T[P], OrganizerProfileGroupByOutputType[P]>
        }
      >
    >


  export type OrganizerProfileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ownerId?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    logoUrl?: boolean
    bannerUrl?: boolean
    website?: boolean
    supportEmail?: boolean
    supportPhone?: boolean
    isVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    members?: boolean | OrganizerProfile$membersArgs<ExtArgs>
    payouts?: boolean | OrganizerProfile$payoutsArgs<ExtArgs>
    _count?: boolean | OrganizerProfileCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organizerProfile"]>

  export type OrganizerProfileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ownerId?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    logoUrl?: boolean
    bannerUrl?: boolean
    website?: boolean
    supportEmail?: boolean
    supportPhone?: boolean
    isVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["organizerProfile"]>

  export type OrganizerProfileSelectScalar = {
    id?: boolean
    ownerId?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    logoUrl?: boolean
    bannerUrl?: boolean
    website?: boolean
    supportEmail?: boolean
    supportPhone?: boolean
    isVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OrganizerProfileInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    members?: boolean | OrganizerProfile$membersArgs<ExtArgs>
    payouts?: boolean | OrganizerProfile$payoutsArgs<ExtArgs>
    _count?: boolean | OrganizerProfileCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OrganizerProfileIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $OrganizerProfilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrganizerProfile"
    objects: {
      members: Prisma.$OrganizerMemberPayload<ExtArgs>[]
      payouts: Prisma.$PayoutRecordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ownerId: string
      name: string
      slug: string
      description: string | null
      logoUrl: string | null
      bannerUrl: string | null
      website: string | null
      supportEmail: string | null
      supportPhone: string | null
      isVerified: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["organizerProfile"]>
    composites: {}
  }

  type OrganizerProfileGetPayload<S extends boolean | null | undefined | OrganizerProfileDefaultArgs> = $Result.GetResult<Prisma.$OrganizerProfilePayload, S>

  type OrganizerProfileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OrganizerProfileFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OrganizerProfileCountAggregateInputType | true
    }

  export interface OrganizerProfileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrganizerProfile'], meta: { name: 'OrganizerProfile' } }
    /**
     * Find zero or one OrganizerProfile that matches the filter.
     * @param {OrganizerProfileFindUniqueArgs} args - Arguments to find a OrganizerProfile
     * @example
     * // Get one OrganizerProfile
     * const organizerProfile = await prisma.organizerProfile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrganizerProfileFindUniqueArgs>(args: SelectSubset<T, OrganizerProfileFindUniqueArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OrganizerProfile that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OrganizerProfileFindUniqueOrThrowArgs} args - Arguments to find a OrganizerProfile
     * @example
     * // Get one OrganizerProfile
     * const organizerProfile = await prisma.organizerProfile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrganizerProfileFindUniqueOrThrowArgs>(args: SelectSubset<T, OrganizerProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OrganizerProfile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerProfileFindFirstArgs} args - Arguments to find a OrganizerProfile
     * @example
     * // Get one OrganizerProfile
     * const organizerProfile = await prisma.organizerProfile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrganizerProfileFindFirstArgs>(args?: SelectSubset<T, OrganizerProfileFindFirstArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OrganizerProfile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerProfileFindFirstOrThrowArgs} args - Arguments to find a OrganizerProfile
     * @example
     * // Get one OrganizerProfile
     * const organizerProfile = await prisma.organizerProfile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrganizerProfileFindFirstOrThrowArgs>(args?: SelectSubset<T, OrganizerProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OrganizerProfiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrganizerProfiles
     * const organizerProfiles = await prisma.organizerProfile.findMany()
     * 
     * // Get first 10 OrganizerProfiles
     * const organizerProfiles = await prisma.organizerProfile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const organizerProfileWithIdOnly = await prisma.organizerProfile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrganizerProfileFindManyArgs>(args?: SelectSubset<T, OrganizerProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OrganizerProfile.
     * @param {OrganizerProfileCreateArgs} args - Arguments to create a OrganizerProfile.
     * @example
     * // Create one OrganizerProfile
     * const OrganizerProfile = await prisma.organizerProfile.create({
     *   data: {
     *     // ... data to create a OrganizerProfile
     *   }
     * })
     * 
     */
    create<T extends OrganizerProfileCreateArgs>(args: SelectSubset<T, OrganizerProfileCreateArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OrganizerProfiles.
     * @param {OrganizerProfileCreateManyArgs} args - Arguments to create many OrganizerProfiles.
     * @example
     * // Create many OrganizerProfiles
     * const organizerProfile = await prisma.organizerProfile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrganizerProfileCreateManyArgs>(args?: SelectSubset<T, OrganizerProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrganizerProfiles and returns the data saved in the database.
     * @param {OrganizerProfileCreateManyAndReturnArgs} args - Arguments to create many OrganizerProfiles.
     * @example
     * // Create many OrganizerProfiles
     * const organizerProfile = await prisma.organizerProfile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrganizerProfiles and only return the `id`
     * const organizerProfileWithIdOnly = await prisma.organizerProfile.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrganizerProfileCreateManyAndReturnArgs>(args?: SelectSubset<T, OrganizerProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OrganizerProfile.
     * @param {OrganizerProfileDeleteArgs} args - Arguments to delete one OrganizerProfile.
     * @example
     * // Delete one OrganizerProfile
     * const OrganizerProfile = await prisma.organizerProfile.delete({
     *   where: {
     *     // ... filter to delete one OrganizerProfile
     *   }
     * })
     * 
     */
    delete<T extends OrganizerProfileDeleteArgs>(args: SelectSubset<T, OrganizerProfileDeleteArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OrganizerProfile.
     * @param {OrganizerProfileUpdateArgs} args - Arguments to update one OrganizerProfile.
     * @example
     * // Update one OrganizerProfile
     * const organizerProfile = await prisma.organizerProfile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrganizerProfileUpdateArgs>(args: SelectSubset<T, OrganizerProfileUpdateArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OrganizerProfiles.
     * @param {OrganizerProfileDeleteManyArgs} args - Arguments to filter OrganizerProfiles to delete.
     * @example
     * // Delete a few OrganizerProfiles
     * const { count } = await prisma.organizerProfile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrganizerProfileDeleteManyArgs>(args?: SelectSubset<T, OrganizerProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrganizerProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrganizerProfiles
     * const organizerProfile = await prisma.organizerProfile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrganizerProfileUpdateManyArgs>(args: SelectSubset<T, OrganizerProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OrganizerProfile.
     * @param {OrganizerProfileUpsertArgs} args - Arguments to update or create a OrganizerProfile.
     * @example
     * // Update or create a OrganizerProfile
     * const organizerProfile = await prisma.organizerProfile.upsert({
     *   create: {
     *     // ... data to create a OrganizerProfile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrganizerProfile we want to update
     *   }
     * })
     */
    upsert<T extends OrganizerProfileUpsertArgs>(args: SelectSubset<T, OrganizerProfileUpsertArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OrganizerProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerProfileCountArgs} args - Arguments to filter OrganizerProfiles to count.
     * @example
     * // Count the number of OrganizerProfiles
     * const count = await prisma.organizerProfile.count({
     *   where: {
     *     // ... the filter for the OrganizerProfiles we want to count
     *   }
     * })
    **/
    count<T extends OrganizerProfileCountArgs>(
      args?: Subset<T, OrganizerProfileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrganizerProfileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrganizerProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrganizerProfileAggregateArgs>(args: Subset<T, OrganizerProfileAggregateArgs>): Prisma.PrismaPromise<GetOrganizerProfileAggregateType<T>>

    /**
     * Group by OrganizerProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerProfileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrganizerProfileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrganizerProfileGroupByArgs['orderBy'] }
        : { orderBy?: OrganizerProfileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrganizerProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrganizerProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrganizerProfile model
   */
  readonly fields: OrganizerProfileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrganizerProfile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrganizerProfileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    members<T extends OrganizerProfile$membersArgs<ExtArgs> = {}>(args?: Subset<T, OrganizerProfile$membersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "findMany"> | Null>
    payouts<T extends OrganizerProfile$payoutsArgs<ExtArgs> = {}>(args?: Subset<T, OrganizerProfile$payoutsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OrganizerProfile model
   */ 
  interface OrganizerProfileFieldRefs {
    readonly id: FieldRef<"OrganizerProfile", 'String'>
    readonly ownerId: FieldRef<"OrganizerProfile", 'String'>
    readonly name: FieldRef<"OrganizerProfile", 'String'>
    readonly slug: FieldRef<"OrganizerProfile", 'String'>
    readonly description: FieldRef<"OrganizerProfile", 'String'>
    readonly logoUrl: FieldRef<"OrganizerProfile", 'String'>
    readonly bannerUrl: FieldRef<"OrganizerProfile", 'String'>
    readonly website: FieldRef<"OrganizerProfile", 'String'>
    readonly supportEmail: FieldRef<"OrganizerProfile", 'String'>
    readonly supportPhone: FieldRef<"OrganizerProfile", 'String'>
    readonly isVerified: FieldRef<"OrganizerProfile", 'Boolean'>
    readonly createdAt: FieldRef<"OrganizerProfile", 'DateTime'>
    readonly updatedAt: FieldRef<"OrganizerProfile", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OrganizerProfile findUnique
   */
  export type OrganizerProfileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerProfile to fetch.
     */
    where: OrganizerProfileWhereUniqueInput
  }

  /**
   * OrganizerProfile findUniqueOrThrow
   */
  export type OrganizerProfileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerProfile to fetch.
     */
    where: OrganizerProfileWhereUniqueInput
  }

  /**
   * OrganizerProfile findFirst
   */
  export type OrganizerProfileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerProfile to fetch.
     */
    where?: OrganizerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizerProfiles to fetch.
     */
    orderBy?: OrganizerProfileOrderByWithRelationInput | OrganizerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrganizerProfiles.
     */
    cursor?: OrganizerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrganizerProfiles.
     */
    distinct?: OrganizerProfileScalarFieldEnum | OrganizerProfileScalarFieldEnum[]
  }

  /**
   * OrganizerProfile findFirstOrThrow
   */
  export type OrganizerProfileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerProfile to fetch.
     */
    where?: OrganizerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizerProfiles to fetch.
     */
    orderBy?: OrganizerProfileOrderByWithRelationInput | OrganizerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrganizerProfiles.
     */
    cursor?: OrganizerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrganizerProfiles.
     */
    distinct?: OrganizerProfileScalarFieldEnum | OrganizerProfileScalarFieldEnum[]
  }

  /**
   * OrganizerProfile findMany
   */
  export type OrganizerProfileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerProfiles to fetch.
     */
    where?: OrganizerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizerProfiles to fetch.
     */
    orderBy?: OrganizerProfileOrderByWithRelationInput | OrganizerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrganizerProfiles.
     */
    cursor?: OrganizerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizerProfiles.
     */
    skip?: number
    distinct?: OrganizerProfileScalarFieldEnum | OrganizerProfileScalarFieldEnum[]
  }

  /**
   * OrganizerProfile create
   */
  export type OrganizerProfileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * The data needed to create a OrganizerProfile.
     */
    data: XOR<OrganizerProfileCreateInput, OrganizerProfileUncheckedCreateInput>
  }

  /**
   * OrganizerProfile createMany
   */
  export type OrganizerProfileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrganizerProfiles.
     */
    data: OrganizerProfileCreateManyInput | OrganizerProfileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrganizerProfile createManyAndReturn
   */
  export type OrganizerProfileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OrganizerProfiles.
     */
    data: OrganizerProfileCreateManyInput | OrganizerProfileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrganizerProfile update
   */
  export type OrganizerProfileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * The data needed to update a OrganizerProfile.
     */
    data: XOR<OrganizerProfileUpdateInput, OrganizerProfileUncheckedUpdateInput>
    /**
     * Choose, which OrganizerProfile to update.
     */
    where: OrganizerProfileWhereUniqueInput
  }

  /**
   * OrganizerProfile updateMany
   */
  export type OrganizerProfileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrganizerProfiles.
     */
    data: XOR<OrganizerProfileUpdateManyMutationInput, OrganizerProfileUncheckedUpdateManyInput>
    /**
     * Filter which OrganizerProfiles to update
     */
    where?: OrganizerProfileWhereInput
  }

  /**
   * OrganizerProfile upsert
   */
  export type OrganizerProfileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * The filter to search for the OrganizerProfile to update in case it exists.
     */
    where: OrganizerProfileWhereUniqueInput
    /**
     * In case the OrganizerProfile found by the `where` argument doesn't exist, create a new OrganizerProfile with this data.
     */
    create: XOR<OrganizerProfileCreateInput, OrganizerProfileUncheckedCreateInput>
    /**
     * In case the OrganizerProfile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrganizerProfileUpdateInput, OrganizerProfileUncheckedUpdateInput>
  }

  /**
   * OrganizerProfile delete
   */
  export type OrganizerProfileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
    /**
     * Filter which OrganizerProfile to delete.
     */
    where: OrganizerProfileWhereUniqueInput
  }

  /**
   * OrganizerProfile deleteMany
   */
  export type OrganizerProfileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrganizerProfiles to delete
     */
    where?: OrganizerProfileWhereInput
  }

  /**
   * OrganizerProfile.members
   */
  export type OrganizerProfile$membersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    where?: OrganizerMemberWhereInput
    orderBy?: OrganizerMemberOrderByWithRelationInput | OrganizerMemberOrderByWithRelationInput[]
    cursor?: OrganizerMemberWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrganizerMemberScalarFieldEnum | OrganizerMemberScalarFieldEnum[]
  }

  /**
   * OrganizerProfile.payouts
   */
  export type OrganizerProfile$payoutsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    where?: PayoutRecordWhereInput
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    cursor?: PayoutRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PayoutRecordScalarFieldEnum | PayoutRecordScalarFieldEnum[]
  }

  /**
   * OrganizerProfile without action
   */
  export type OrganizerProfileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerProfile
     */
    select?: OrganizerProfileSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerProfileInclude<ExtArgs> | null
  }


  /**
   * Model OrganizerMember
   */

  export type AggregateOrganizerMember = {
    _count: OrganizerMemberCountAggregateOutputType | null
    _min: OrganizerMemberMinAggregateOutputType | null
    _max: OrganizerMemberMaxAggregateOutputType | null
  }

  export type OrganizerMemberMinAggregateOutputType = {
    id: string | null
    organizerId: string | null
    userId: string | null
    role: string | null
    createdAt: Date | null
  }

  export type OrganizerMemberMaxAggregateOutputType = {
    id: string | null
    organizerId: string | null
    userId: string | null
    role: string | null
    createdAt: Date | null
  }

  export type OrganizerMemberCountAggregateOutputType = {
    id: number
    organizerId: number
    userId: number
    role: number
    createdAt: number
    _all: number
  }


  export type OrganizerMemberMinAggregateInputType = {
    id?: true
    organizerId?: true
    userId?: true
    role?: true
    createdAt?: true
  }

  export type OrganizerMemberMaxAggregateInputType = {
    id?: true
    organizerId?: true
    userId?: true
    role?: true
    createdAt?: true
  }

  export type OrganizerMemberCountAggregateInputType = {
    id?: true
    organizerId?: true
    userId?: true
    role?: true
    createdAt?: true
    _all?: true
  }

  export type OrganizerMemberAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrganizerMember to aggregate.
     */
    where?: OrganizerMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizerMembers to fetch.
     */
    orderBy?: OrganizerMemberOrderByWithRelationInput | OrganizerMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrganizerMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizerMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizerMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrganizerMembers
    **/
    _count?: true | OrganizerMemberCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrganizerMemberMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrganizerMemberMaxAggregateInputType
  }

  export type GetOrganizerMemberAggregateType<T extends OrganizerMemberAggregateArgs> = {
        [P in keyof T & keyof AggregateOrganizerMember]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrganizerMember[P]>
      : GetScalarType<T[P], AggregateOrganizerMember[P]>
  }




  export type OrganizerMemberGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizerMemberWhereInput
    orderBy?: OrganizerMemberOrderByWithAggregationInput | OrganizerMemberOrderByWithAggregationInput[]
    by: OrganizerMemberScalarFieldEnum[] | OrganizerMemberScalarFieldEnum
    having?: OrganizerMemberScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrganizerMemberCountAggregateInputType | true
    _min?: OrganizerMemberMinAggregateInputType
    _max?: OrganizerMemberMaxAggregateInputType
  }

  export type OrganizerMemberGroupByOutputType = {
    id: string
    organizerId: string
    userId: string
    role: string
    createdAt: Date
    _count: OrganizerMemberCountAggregateOutputType | null
    _min: OrganizerMemberMinAggregateOutputType | null
    _max: OrganizerMemberMaxAggregateOutputType | null
  }

  type GetOrganizerMemberGroupByPayload<T extends OrganizerMemberGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrganizerMemberGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrganizerMemberGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrganizerMemberGroupByOutputType[P]>
            : GetScalarType<T[P], OrganizerMemberGroupByOutputType[P]>
        }
      >
    >


  export type OrganizerMemberSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizerId?: boolean
    userId?: boolean
    role?: boolean
    createdAt?: boolean
    organizer?: boolean | OrganizerProfileDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organizerMember"]>

  export type OrganizerMemberSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizerId?: boolean
    userId?: boolean
    role?: boolean
    createdAt?: boolean
    organizer?: boolean | OrganizerProfileDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organizerMember"]>

  export type OrganizerMemberSelectScalar = {
    id?: boolean
    organizerId?: boolean
    userId?: boolean
    role?: boolean
    createdAt?: boolean
  }

  export type OrganizerMemberInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organizer?: boolean | OrganizerProfileDefaultArgs<ExtArgs>
  }
  export type OrganizerMemberIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organizer?: boolean | OrganizerProfileDefaultArgs<ExtArgs>
  }

  export type $OrganizerMemberPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrganizerMember"
    objects: {
      organizer: Prisma.$OrganizerProfilePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      organizerId: string
      userId: string
      role: string
      createdAt: Date
    }, ExtArgs["result"]["organizerMember"]>
    composites: {}
  }

  type OrganizerMemberGetPayload<S extends boolean | null | undefined | OrganizerMemberDefaultArgs> = $Result.GetResult<Prisma.$OrganizerMemberPayload, S>

  type OrganizerMemberCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OrganizerMemberFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OrganizerMemberCountAggregateInputType | true
    }

  export interface OrganizerMemberDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrganizerMember'], meta: { name: 'OrganizerMember' } }
    /**
     * Find zero or one OrganizerMember that matches the filter.
     * @param {OrganizerMemberFindUniqueArgs} args - Arguments to find a OrganizerMember
     * @example
     * // Get one OrganizerMember
     * const organizerMember = await prisma.organizerMember.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrganizerMemberFindUniqueArgs>(args: SelectSubset<T, OrganizerMemberFindUniqueArgs<ExtArgs>>): Prisma__OrganizerMemberClient<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OrganizerMember that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OrganizerMemberFindUniqueOrThrowArgs} args - Arguments to find a OrganizerMember
     * @example
     * // Get one OrganizerMember
     * const organizerMember = await prisma.organizerMember.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrganizerMemberFindUniqueOrThrowArgs>(args: SelectSubset<T, OrganizerMemberFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrganizerMemberClient<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OrganizerMember that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerMemberFindFirstArgs} args - Arguments to find a OrganizerMember
     * @example
     * // Get one OrganizerMember
     * const organizerMember = await prisma.organizerMember.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrganizerMemberFindFirstArgs>(args?: SelectSubset<T, OrganizerMemberFindFirstArgs<ExtArgs>>): Prisma__OrganizerMemberClient<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OrganizerMember that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerMemberFindFirstOrThrowArgs} args - Arguments to find a OrganizerMember
     * @example
     * // Get one OrganizerMember
     * const organizerMember = await prisma.organizerMember.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrganizerMemberFindFirstOrThrowArgs>(args?: SelectSubset<T, OrganizerMemberFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrganizerMemberClient<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OrganizerMembers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerMemberFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrganizerMembers
     * const organizerMembers = await prisma.organizerMember.findMany()
     * 
     * // Get first 10 OrganizerMembers
     * const organizerMembers = await prisma.organizerMember.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const organizerMemberWithIdOnly = await prisma.organizerMember.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrganizerMemberFindManyArgs>(args?: SelectSubset<T, OrganizerMemberFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OrganizerMember.
     * @param {OrganizerMemberCreateArgs} args - Arguments to create a OrganizerMember.
     * @example
     * // Create one OrganizerMember
     * const OrganizerMember = await prisma.organizerMember.create({
     *   data: {
     *     // ... data to create a OrganizerMember
     *   }
     * })
     * 
     */
    create<T extends OrganizerMemberCreateArgs>(args: SelectSubset<T, OrganizerMemberCreateArgs<ExtArgs>>): Prisma__OrganizerMemberClient<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OrganizerMembers.
     * @param {OrganizerMemberCreateManyArgs} args - Arguments to create many OrganizerMembers.
     * @example
     * // Create many OrganizerMembers
     * const organizerMember = await prisma.organizerMember.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrganizerMemberCreateManyArgs>(args?: SelectSubset<T, OrganizerMemberCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrganizerMembers and returns the data saved in the database.
     * @param {OrganizerMemberCreateManyAndReturnArgs} args - Arguments to create many OrganizerMembers.
     * @example
     * // Create many OrganizerMembers
     * const organizerMember = await prisma.organizerMember.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrganizerMembers and only return the `id`
     * const organizerMemberWithIdOnly = await prisma.organizerMember.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrganizerMemberCreateManyAndReturnArgs>(args?: SelectSubset<T, OrganizerMemberCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OrganizerMember.
     * @param {OrganizerMemberDeleteArgs} args - Arguments to delete one OrganizerMember.
     * @example
     * // Delete one OrganizerMember
     * const OrganizerMember = await prisma.organizerMember.delete({
     *   where: {
     *     // ... filter to delete one OrganizerMember
     *   }
     * })
     * 
     */
    delete<T extends OrganizerMemberDeleteArgs>(args: SelectSubset<T, OrganizerMemberDeleteArgs<ExtArgs>>): Prisma__OrganizerMemberClient<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OrganizerMember.
     * @param {OrganizerMemberUpdateArgs} args - Arguments to update one OrganizerMember.
     * @example
     * // Update one OrganizerMember
     * const organizerMember = await prisma.organizerMember.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrganizerMemberUpdateArgs>(args: SelectSubset<T, OrganizerMemberUpdateArgs<ExtArgs>>): Prisma__OrganizerMemberClient<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OrganizerMembers.
     * @param {OrganizerMemberDeleteManyArgs} args - Arguments to filter OrganizerMembers to delete.
     * @example
     * // Delete a few OrganizerMembers
     * const { count } = await prisma.organizerMember.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrganizerMemberDeleteManyArgs>(args?: SelectSubset<T, OrganizerMemberDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrganizerMembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerMemberUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrganizerMembers
     * const organizerMember = await prisma.organizerMember.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrganizerMemberUpdateManyArgs>(args: SelectSubset<T, OrganizerMemberUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OrganizerMember.
     * @param {OrganizerMemberUpsertArgs} args - Arguments to update or create a OrganizerMember.
     * @example
     * // Update or create a OrganizerMember
     * const organizerMember = await prisma.organizerMember.upsert({
     *   create: {
     *     // ... data to create a OrganizerMember
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrganizerMember we want to update
     *   }
     * })
     */
    upsert<T extends OrganizerMemberUpsertArgs>(args: SelectSubset<T, OrganizerMemberUpsertArgs<ExtArgs>>): Prisma__OrganizerMemberClient<$Result.GetResult<Prisma.$OrganizerMemberPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OrganizerMembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerMemberCountArgs} args - Arguments to filter OrganizerMembers to count.
     * @example
     * // Count the number of OrganizerMembers
     * const count = await prisma.organizerMember.count({
     *   where: {
     *     // ... the filter for the OrganizerMembers we want to count
     *   }
     * })
    **/
    count<T extends OrganizerMemberCountArgs>(
      args?: Subset<T, OrganizerMemberCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrganizerMemberCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrganizerMember.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerMemberAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrganizerMemberAggregateArgs>(args: Subset<T, OrganizerMemberAggregateArgs>): Prisma.PrismaPromise<GetOrganizerMemberAggregateType<T>>

    /**
     * Group by OrganizerMember.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizerMemberGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrganizerMemberGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrganizerMemberGroupByArgs['orderBy'] }
        : { orderBy?: OrganizerMemberGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrganizerMemberGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrganizerMemberGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrganizerMember model
   */
  readonly fields: OrganizerMemberFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrganizerMember.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrganizerMemberClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    organizer<T extends OrganizerProfileDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrganizerProfileDefaultArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OrganizerMember model
   */ 
  interface OrganizerMemberFieldRefs {
    readonly id: FieldRef<"OrganizerMember", 'String'>
    readonly organizerId: FieldRef<"OrganizerMember", 'String'>
    readonly userId: FieldRef<"OrganizerMember", 'String'>
    readonly role: FieldRef<"OrganizerMember", 'String'>
    readonly createdAt: FieldRef<"OrganizerMember", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OrganizerMember findUnique
   */
  export type OrganizerMemberFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerMember to fetch.
     */
    where: OrganizerMemberWhereUniqueInput
  }

  /**
   * OrganizerMember findUniqueOrThrow
   */
  export type OrganizerMemberFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerMember to fetch.
     */
    where: OrganizerMemberWhereUniqueInput
  }

  /**
   * OrganizerMember findFirst
   */
  export type OrganizerMemberFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerMember to fetch.
     */
    where?: OrganizerMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizerMembers to fetch.
     */
    orderBy?: OrganizerMemberOrderByWithRelationInput | OrganizerMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrganizerMembers.
     */
    cursor?: OrganizerMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizerMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizerMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrganizerMembers.
     */
    distinct?: OrganizerMemberScalarFieldEnum | OrganizerMemberScalarFieldEnum[]
  }

  /**
   * OrganizerMember findFirstOrThrow
   */
  export type OrganizerMemberFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerMember to fetch.
     */
    where?: OrganizerMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizerMembers to fetch.
     */
    orderBy?: OrganizerMemberOrderByWithRelationInput | OrganizerMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrganizerMembers.
     */
    cursor?: OrganizerMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizerMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizerMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrganizerMembers.
     */
    distinct?: OrganizerMemberScalarFieldEnum | OrganizerMemberScalarFieldEnum[]
  }

  /**
   * OrganizerMember findMany
   */
  export type OrganizerMemberFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * Filter, which OrganizerMembers to fetch.
     */
    where?: OrganizerMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrganizerMembers to fetch.
     */
    orderBy?: OrganizerMemberOrderByWithRelationInput | OrganizerMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrganizerMembers.
     */
    cursor?: OrganizerMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrganizerMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrganizerMembers.
     */
    skip?: number
    distinct?: OrganizerMemberScalarFieldEnum | OrganizerMemberScalarFieldEnum[]
  }

  /**
   * OrganizerMember create
   */
  export type OrganizerMemberCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * The data needed to create a OrganizerMember.
     */
    data: XOR<OrganizerMemberCreateInput, OrganizerMemberUncheckedCreateInput>
  }

  /**
   * OrganizerMember createMany
   */
  export type OrganizerMemberCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrganizerMembers.
     */
    data: OrganizerMemberCreateManyInput | OrganizerMemberCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrganizerMember createManyAndReturn
   */
  export type OrganizerMemberCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OrganizerMembers.
     */
    data: OrganizerMemberCreateManyInput | OrganizerMemberCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrganizerMember update
   */
  export type OrganizerMemberUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * The data needed to update a OrganizerMember.
     */
    data: XOR<OrganizerMemberUpdateInput, OrganizerMemberUncheckedUpdateInput>
    /**
     * Choose, which OrganizerMember to update.
     */
    where: OrganizerMemberWhereUniqueInput
  }

  /**
   * OrganizerMember updateMany
   */
  export type OrganizerMemberUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrganizerMembers.
     */
    data: XOR<OrganizerMemberUpdateManyMutationInput, OrganizerMemberUncheckedUpdateManyInput>
    /**
     * Filter which OrganizerMembers to update
     */
    where?: OrganizerMemberWhereInput
  }

  /**
   * OrganizerMember upsert
   */
  export type OrganizerMemberUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * The filter to search for the OrganizerMember to update in case it exists.
     */
    where: OrganizerMemberWhereUniqueInput
    /**
     * In case the OrganizerMember found by the `where` argument doesn't exist, create a new OrganizerMember with this data.
     */
    create: XOR<OrganizerMemberCreateInput, OrganizerMemberUncheckedCreateInput>
    /**
     * In case the OrganizerMember was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrganizerMemberUpdateInput, OrganizerMemberUncheckedUpdateInput>
  }

  /**
   * OrganizerMember delete
   */
  export type OrganizerMemberDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
    /**
     * Filter which OrganizerMember to delete.
     */
    where: OrganizerMemberWhereUniqueInput
  }

  /**
   * OrganizerMember deleteMany
   */
  export type OrganizerMemberDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrganizerMembers to delete
     */
    where?: OrganizerMemberWhereInput
  }

  /**
   * OrganizerMember without action
   */
  export type OrganizerMemberDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizerMember
     */
    select?: OrganizerMemberSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizerMemberInclude<ExtArgs> | null
  }


  /**
   * Model PayoutRecord
   */

  export type AggregatePayoutRecord = {
    _count: PayoutRecordCountAggregateOutputType | null
    _avg: PayoutRecordAvgAggregateOutputType | null
    _sum: PayoutRecordSumAggregateOutputType | null
    _min: PayoutRecordMinAggregateOutputType | null
    _max: PayoutRecordMaxAggregateOutputType | null
  }

  export type PayoutRecordAvgAggregateOutputType = {
    amount: number | null
  }

  export type PayoutRecordSumAggregateOutputType = {
    amount: number | null
  }

  export type PayoutRecordMinAggregateOutputType = {
    id: string | null
    organizerId: string | null
    amount: number | null
    status: string | null
    referenceId: string | null
    createdAt: Date | null
  }

  export type PayoutRecordMaxAggregateOutputType = {
    id: string | null
    organizerId: string | null
    amount: number | null
    status: string | null
    referenceId: string | null
    createdAt: Date | null
  }

  export type PayoutRecordCountAggregateOutputType = {
    id: number
    organizerId: number
    amount: number
    status: number
    referenceId: number
    createdAt: number
    _all: number
  }


  export type PayoutRecordAvgAggregateInputType = {
    amount?: true
  }

  export type PayoutRecordSumAggregateInputType = {
    amount?: true
  }

  export type PayoutRecordMinAggregateInputType = {
    id?: true
    organizerId?: true
    amount?: true
    status?: true
    referenceId?: true
    createdAt?: true
  }

  export type PayoutRecordMaxAggregateInputType = {
    id?: true
    organizerId?: true
    amount?: true
    status?: true
    referenceId?: true
    createdAt?: true
  }

  export type PayoutRecordCountAggregateInputType = {
    id?: true
    organizerId?: true
    amount?: true
    status?: true
    referenceId?: true
    createdAt?: true
    _all?: true
  }

  export type PayoutRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PayoutRecord to aggregate.
     */
    where?: PayoutRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PayoutRecords to fetch.
     */
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PayoutRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PayoutRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PayoutRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PayoutRecords
    **/
    _count?: true | PayoutRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PayoutRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PayoutRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PayoutRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PayoutRecordMaxAggregateInputType
  }

  export type GetPayoutRecordAggregateType<T extends PayoutRecordAggregateArgs> = {
        [P in keyof T & keyof AggregatePayoutRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayoutRecord[P]>
      : GetScalarType<T[P], AggregatePayoutRecord[P]>
  }




  export type PayoutRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PayoutRecordWhereInput
    orderBy?: PayoutRecordOrderByWithAggregationInput | PayoutRecordOrderByWithAggregationInput[]
    by: PayoutRecordScalarFieldEnum[] | PayoutRecordScalarFieldEnum
    having?: PayoutRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PayoutRecordCountAggregateInputType | true
    _avg?: PayoutRecordAvgAggregateInputType
    _sum?: PayoutRecordSumAggregateInputType
    _min?: PayoutRecordMinAggregateInputType
    _max?: PayoutRecordMaxAggregateInputType
  }

  export type PayoutRecordGroupByOutputType = {
    id: string
    organizerId: string
    amount: number
    status: string
    referenceId: string | null
    createdAt: Date
    _count: PayoutRecordCountAggregateOutputType | null
    _avg: PayoutRecordAvgAggregateOutputType | null
    _sum: PayoutRecordSumAggregateOutputType | null
    _min: PayoutRecordMinAggregateOutputType | null
    _max: PayoutRecordMaxAggregateOutputType | null
  }

  type GetPayoutRecordGroupByPayload<T extends PayoutRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PayoutRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PayoutRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PayoutRecordGroupByOutputType[P]>
            : GetScalarType<T[P], PayoutRecordGroupByOutputType[P]>
        }
      >
    >


  export type PayoutRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizerId?: boolean
    amount?: boolean
    status?: boolean
    referenceId?: boolean
    createdAt?: boolean
    organizer?: boolean | OrganizerProfileDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payoutRecord"]>

  export type PayoutRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organizerId?: boolean
    amount?: boolean
    status?: boolean
    referenceId?: boolean
    createdAt?: boolean
    organizer?: boolean | OrganizerProfileDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payoutRecord"]>

  export type PayoutRecordSelectScalar = {
    id?: boolean
    organizerId?: boolean
    amount?: boolean
    status?: boolean
    referenceId?: boolean
    createdAt?: boolean
  }

  export type PayoutRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organizer?: boolean | OrganizerProfileDefaultArgs<ExtArgs>
  }
  export type PayoutRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organizer?: boolean | OrganizerProfileDefaultArgs<ExtArgs>
  }

  export type $PayoutRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PayoutRecord"
    objects: {
      organizer: Prisma.$OrganizerProfilePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      organizerId: string
      amount: number
      status: string
      referenceId: string | null
      createdAt: Date
    }, ExtArgs["result"]["payoutRecord"]>
    composites: {}
  }

  type PayoutRecordGetPayload<S extends boolean | null | undefined | PayoutRecordDefaultArgs> = $Result.GetResult<Prisma.$PayoutRecordPayload, S>

  type PayoutRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PayoutRecordFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PayoutRecordCountAggregateInputType | true
    }

  export interface PayoutRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PayoutRecord'], meta: { name: 'PayoutRecord' } }
    /**
     * Find zero or one PayoutRecord that matches the filter.
     * @param {PayoutRecordFindUniqueArgs} args - Arguments to find a PayoutRecord
     * @example
     * // Get one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PayoutRecordFindUniqueArgs>(args: SelectSubset<T, PayoutRecordFindUniqueArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PayoutRecord that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PayoutRecordFindUniqueOrThrowArgs} args - Arguments to find a PayoutRecord
     * @example
     * // Get one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PayoutRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, PayoutRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PayoutRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordFindFirstArgs} args - Arguments to find a PayoutRecord
     * @example
     * // Get one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PayoutRecordFindFirstArgs>(args?: SelectSubset<T, PayoutRecordFindFirstArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PayoutRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordFindFirstOrThrowArgs} args - Arguments to find a PayoutRecord
     * @example
     * // Get one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PayoutRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, PayoutRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PayoutRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PayoutRecords
     * const payoutRecords = await prisma.payoutRecord.findMany()
     * 
     * // Get first 10 PayoutRecords
     * const payoutRecords = await prisma.payoutRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const payoutRecordWithIdOnly = await prisma.payoutRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PayoutRecordFindManyArgs>(args?: SelectSubset<T, PayoutRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PayoutRecord.
     * @param {PayoutRecordCreateArgs} args - Arguments to create a PayoutRecord.
     * @example
     * // Create one PayoutRecord
     * const PayoutRecord = await prisma.payoutRecord.create({
     *   data: {
     *     // ... data to create a PayoutRecord
     *   }
     * })
     * 
     */
    create<T extends PayoutRecordCreateArgs>(args: SelectSubset<T, PayoutRecordCreateArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PayoutRecords.
     * @param {PayoutRecordCreateManyArgs} args - Arguments to create many PayoutRecords.
     * @example
     * // Create many PayoutRecords
     * const payoutRecord = await prisma.payoutRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PayoutRecordCreateManyArgs>(args?: SelectSubset<T, PayoutRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PayoutRecords and returns the data saved in the database.
     * @param {PayoutRecordCreateManyAndReturnArgs} args - Arguments to create many PayoutRecords.
     * @example
     * // Create many PayoutRecords
     * const payoutRecord = await prisma.payoutRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PayoutRecords and only return the `id`
     * const payoutRecordWithIdOnly = await prisma.payoutRecord.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PayoutRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, PayoutRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PayoutRecord.
     * @param {PayoutRecordDeleteArgs} args - Arguments to delete one PayoutRecord.
     * @example
     * // Delete one PayoutRecord
     * const PayoutRecord = await prisma.payoutRecord.delete({
     *   where: {
     *     // ... filter to delete one PayoutRecord
     *   }
     * })
     * 
     */
    delete<T extends PayoutRecordDeleteArgs>(args: SelectSubset<T, PayoutRecordDeleteArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PayoutRecord.
     * @param {PayoutRecordUpdateArgs} args - Arguments to update one PayoutRecord.
     * @example
     * // Update one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PayoutRecordUpdateArgs>(args: SelectSubset<T, PayoutRecordUpdateArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PayoutRecords.
     * @param {PayoutRecordDeleteManyArgs} args - Arguments to filter PayoutRecords to delete.
     * @example
     * // Delete a few PayoutRecords
     * const { count } = await prisma.payoutRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PayoutRecordDeleteManyArgs>(args?: SelectSubset<T, PayoutRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PayoutRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PayoutRecords
     * const payoutRecord = await prisma.payoutRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PayoutRecordUpdateManyArgs>(args: SelectSubset<T, PayoutRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PayoutRecord.
     * @param {PayoutRecordUpsertArgs} args - Arguments to update or create a PayoutRecord.
     * @example
     * // Update or create a PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.upsert({
     *   create: {
     *     // ... data to create a PayoutRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PayoutRecord we want to update
     *   }
     * })
     */
    upsert<T extends PayoutRecordUpsertArgs>(args: SelectSubset<T, PayoutRecordUpsertArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PayoutRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordCountArgs} args - Arguments to filter PayoutRecords to count.
     * @example
     * // Count the number of PayoutRecords
     * const count = await prisma.payoutRecord.count({
     *   where: {
     *     // ... the filter for the PayoutRecords we want to count
     *   }
     * })
    **/
    count<T extends PayoutRecordCountArgs>(
      args?: Subset<T, PayoutRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PayoutRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PayoutRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PayoutRecordAggregateArgs>(args: Subset<T, PayoutRecordAggregateArgs>): Prisma.PrismaPromise<GetPayoutRecordAggregateType<T>>

    /**
     * Group by PayoutRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PayoutRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PayoutRecordGroupByArgs['orderBy'] }
        : { orderBy?: PayoutRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PayoutRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayoutRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PayoutRecord model
   */
  readonly fields: PayoutRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PayoutRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PayoutRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    organizer<T extends OrganizerProfileDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrganizerProfileDefaultArgs<ExtArgs>>): Prisma__OrganizerProfileClient<$Result.GetResult<Prisma.$OrganizerProfilePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PayoutRecord model
   */ 
  interface PayoutRecordFieldRefs {
    readonly id: FieldRef<"PayoutRecord", 'String'>
    readonly organizerId: FieldRef<"PayoutRecord", 'String'>
    readonly amount: FieldRef<"PayoutRecord", 'Float'>
    readonly status: FieldRef<"PayoutRecord", 'String'>
    readonly referenceId: FieldRef<"PayoutRecord", 'String'>
    readonly createdAt: FieldRef<"PayoutRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PayoutRecord findUnique
   */
  export type PayoutRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecord to fetch.
     */
    where: PayoutRecordWhereUniqueInput
  }

  /**
   * PayoutRecord findUniqueOrThrow
   */
  export type PayoutRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecord to fetch.
     */
    where: PayoutRecordWhereUniqueInput
  }

  /**
   * PayoutRecord findFirst
   */
  export type PayoutRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecord to fetch.
     */
    where?: PayoutRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PayoutRecords to fetch.
     */
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PayoutRecords.
     */
    cursor?: PayoutRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PayoutRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PayoutRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PayoutRecords.
     */
    distinct?: PayoutRecordScalarFieldEnum | PayoutRecordScalarFieldEnum[]
  }

  /**
   * PayoutRecord findFirstOrThrow
   */
  export type PayoutRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecord to fetch.
     */
    where?: PayoutRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PayoutRecords to fetch.
     */
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PayoutRecords.
     */
    cursor?: PayoutRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PayoutRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PayoutRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PayoutRecords.
     */
    distinct?: PayoutRecordScalarFieldEnum | PayoutRecordScalarFieldEnum[]
  }

  /**
   * PayoutRecord findMany
   */
  export type PayoutRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecords to fetch.
     */
    where?: PayoutRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PayoutRecords to fetch.
     */
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PayoutRecords.
     */
    cursor?: PayoutRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PayoutRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PayoutRecords.
     */
    skip?: number
    distinct?: PayoutRecordScalarFieldEnum | PayoutRecordScalarFieldEnum[]
  }

  /**
   * PayoutRecord create
   */
  export type PayoutRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a PayoutRecord.
     */
    data: XOR<PayoutRecordCreateInput, PayoutRecordUncheckedCreateInput>
  }

  /**
   * PayoutRecord createMany
   */
  export type PayoutRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PayoutRecords.
     */
    data: PayoutRecordCreateManyInput | PayoutRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PayoutRecord createManyAndReturn
   */
  export type PayoutRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PayoutRecords.
     */
    data: PayoutRecordCreateManyInput | PayoutRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PayoutRecord update
   */
  export type PayoutRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a PayoutRecord.
     */
    data: XOR<PayoutRecordUpdateInput, PayoutRecordUncheckedUpdateInput>
    /**
     * Choose, which PayoutRecord to update.
     */
    where: PayoutRecordWhereUniqueInput
  }

  /**
   * PayoutRecord updateMany
   */
  export type PayoutRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PayoutRecords.
     */
    data: XOR<PayoutRecordUpdateManyMutationInput, PayoutRecordUncheckedUpdateManyInput>
    /**
     * Filter which PayoutRecords to update
     */
    where?: PayoutRecordWhereInput
  }

  /**
   * PayoutRecord upsert
   */
  export type PayoutRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the PayoutRecord to update in case it exists.
     */
    where: PayoutRecordWhereUniqueInput
    /**
     * In case the PayoutRecord found by the `where` argument doesn't exist, create a new PayoutRecord with this data.
     */
    create: XOR<PayoutRecordCreateInput, PayoutRecordUncheckedCreateInput>
    /**
     * In case the PayoutRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PayoutRecordUpdateInput, PayoutRecordUncheckedUpdateInput>
  }

  /**
   * PayoutRecord delete
   */
  export type PayoutRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter which PayoutRecord to delete.
     */
    where: PayoutRecordWhereUniqueInput
  }

  /**
   * PayoutRecord deleteMany
   */
  export type PayoutRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PayoutRecords to delete
     */
    where?: PayoutRecordWhereInput
  }

  /**
   * PayoutRecord without action
   */
  export type PayoutRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const OrganizerProfileScalarFieldEnum: {
    id: 'id',
    ownerId: 'ownerId',
    name: 'name',
    slug: 'slug',
    description: 'description',
    logoUrl: 'logoUrl',
    bannerUrl: 'bannerUrl',
    website: 'website',
    supportEmail: 'supportEmail',
    supportPhone: 'supportPhone',
    isVerified: 'isVerified',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OrganizerProfileScalarFieldEnum = (typeof OrganizerProfileScalarFieldEnum)[keyof typeof OrganizerProfileScalarFieldEnum]


  export const OrganizerMemberScalarFieldEnum: {
    id: 'id',
    organizerId: 'organizerId',
    userId: 'userId',
    role: 'role',
    createdAt: 'createdAt'
  };

  export type OrganizerMemberScalarFieldEnum = (typeof OrganizerMemberScalarFieldEnum)[keyof typeof OrganizerMemberScalarFieldEnum]


  export const PayoutRecordScalarFieldEnum: {
    id: 'id',
    organizerId: 'organizerId',
    amount: 'amount',
    status: 'status',
    referenceId: 'referenceId',
    createdAt: 'createdAt'
  };

  export type PayoutRecordScalarFieldEnum = (typeof PayoutRecordScalarFieldEnum)[keyof typeof PayoutRecordScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    
  /**
   * Deep Input Types
   */


  export type OrganizerProfileWhereInput = {
    AND?: OrganizerProfileWhereInput | OrganizerProfileWhereInput[]
    OR?: OrganizerProfileWhereInput[]
    NOT?: OrganizerProfileWhereInput | OrganizerProfileWhereInput[]
    id?: StringFilter<"OrganizerProfile"> | string
    ownerId?: StringFilter<"OrganizerProfile"> | string
    name?: StringFilter<"OrganizerProfile"> | string
    slug?: StringFilter<"OrganizerProfile"> | string
    description?: StringNullableFilter<"OrganizerProfile"> | string | null
    logoUrl?: StringNullableFilter<"OrganizerProfile"> | string | null
    bannerUrl?: StringNullableFilter<"OrganizerProfile"> | string | null
    website?: StringNullableFilter<"OrganizerProfile"> | string | null
    supportEmail?: StringNullableFilter<"OrganizerProfile"> | string | null
    supportPhone?: StringNullableFilter<"OrganizerProfile"> | string | null
    isVerified?: BoolFilter<"OrganizerProfile"> | boolean
    createdAt?: DateTimeFilter<"OrganizerProfile"> | Date | string
    updatedAt?: DateTimeFilter<"OrganizerProfile"> | Date | string
    members?: OrganizerMemberListRelationFilter
    payouts?: PayoutRecordListRelationFilter
  }

  export type OrganizerProfileOrderByWithRelationInput = {
    id?: SortOrder
    ownerId?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrderInput | SortOrder
    logoUrl?: SortOrderInput | SortOrder
    bannerUrl?: SortOrderInput | SortOrder
    website?: SortOrderInput | SortOrder
    supportEmail?: SortOrderInput | SortOrder
    supportPhone?: SortOrderInput | SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    members?: OrganizerMemberOrderByRelationAggregateInput
    payouts?: PayoutRecordOrderByRelationAggregateInput
  }

  export type OrganizerProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: OrganizerProfileWhereInput | OrganizerProfileWhereInput[]
    OR?: OrganizerProfileWhereInput[]
    NOT?: OrganizerProfileWhereInput | OrganizerProfileWhereInput[]
    ownerId?: StringFilter<"OrganizerProfile"> | string
    name?: StringFilter<"OrganizerProfile"> | string
    description?: StringNullableFilter<"OrganizerProfile"> | string | null
    logoUrl?: StringNullableFilter<"OrganizerProfile"> | string | null
    bannerUrl?: StringNullableFilter<"OrganizerProfile"> | string | null
    website?: StringNullableFilter<"OrganizerProfile"> | string | null
    supportEmail?: StringNullableFilter<"OrganizerProfile"> | string | null
    supportPhone?: StringNullableFilter<"OrganizerProfile"> | string | null
    isVerified?: BoolFilter<"OrganizerProfile"> | boolean
    createdAt?: DateTimeFilter<"OrganizerProfile"> | Date | string
    updatedAt?: DateTimeFilter<"OrganizerProfile"> | Date | string
    members?: OrganizerMemberListRelationFilter
    payouts?: PayoutRecordListRelationFilter
  }, "id" | "slug">

  export type OrganizerProfileOrderByWithAggregationInput = {
    id?: SortOrder
    ownerId?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrderInput | SortOrder
    logoUrl?: SortOrderInput | SortOrder
    bannerUrl?: SortOrderInput | SortOrder
    website?: SortOrderInput | SortOrder
    supportEmail?: SortOrderInput | SortOrder
    supportPhone?: SortOrderInput | SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OrganizerProfileCountOrderByAggregateInput
    _max?: OrganizerProfileMaxOrderByAggregateInput
    _min?: OrganizerProfileMinOrderByAggregateInput
  }

  export type OrganizerProfileScalarWhereWithAggregatesInput = {
    AND?: OrganizerProfileScalarWhereWithAggregatesInput | OrganizerProfileScalarWhereWithAggregatesInput[]
    OR?: OrganizerProfileScalarWhereWithAggregatesInput[]
    NOT?: OrganizerProfileScalarWhereWithAggregatesInput | OrganizerProfileScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OrganizerProfile"> | string
    ownerId?: StringWithAggregatesFilter<"OrganizerProfile"> | string
    name?: StringWithAggregatesFilter<"OrganizerProfile"> | string
    slug?: StringWithAggregatesFilter<"OrganizerProfile"> | string
    description?: StringNullableWithAggregatesFilter<"OrganizerProfile"> | string | null
    logoUrl?: StringNullableWithAggregatesFilter<"OrganizerProfile"> | string | null
    bannerUrl?: StringNullableWithAggregatesFilter<"OrganizerProfile"> | string | null
    website?: StringNullableWithAggregatesFilter<"OrganizerProfile"> | string | null
    supportEmail?: StringNullableWithAggregatesFilter<"OrganizerProfile"> | string | null
    supportPhone?: StringNullableWithAggregatesFilter<"OrganizerProfile"> | string | null
    isVerified?: BoolWithAggregatesFilter<"OrganizerProfile"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"OrganizerProfile"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"OrganizerProfile"> | Date | string
  }

  export type OrganizerMemberWhereInput = {
    AND?: OrganizerMemberWhereInput | OrganizerMemberWhereInput[]
    OR?: OrganizerMemberWhereInput[]
    NOT?: OrganizerMemberWhereInput | OrganizerMemberWhereInput[]
    id?: StringFilter<"OrganizerMember"> | string
    organizerId?: StringFilter<"OrganizerMember"> | string
    userId?: StringFilter<"OrganizerMember"> | string
    role?: StringFilter<"OrganizerMember"> | string
    createdAt?: DateTimeFilter<"OrganizerMember"> | Date | string
    organizer?: XOR<OrganizerProfileRelationFilter, OrganizerProfileWhereInput>
  }

  export type OrganizerMemberOrderByWithRelationInput = {
    id?: SortOrder
    organizerId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    organizer?: OrganizerProfileOrderByWithRelationInput
  }

  export type OrganizerMemberWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    organizerId_userId?: OrganizerMemberOrganizerIdUserIdCompoundUniqueInput
    AND?: OrganizerMemberWhereInput | OrganizerMemberWhereInput[]
    OR?: OrganizerMemberWhereInput[]
    NOT?: OrganizerMemberWhereInput | OrganizerMemberWhereInput[]
    organizerId?: StringFilter<"OrganizerMember"> | string
    userId?: StringFilter<"OrganizerMember"> | string
    role?: StringFilter<"OrganizerMember"> | string
    createdAt?: DateTimeFilter<"OrganizerMember"> | Date | string
    organizer?: XOR<OrganizerProfileRelationFilter, OrganizerProfileWhereInput>
  }, "id" | "organizerId_userId">

  export type OrganizerMemberOrderByWithAggregationInput = {
    id?: SortOrder
    organizerId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    _count?: OrganizerMemberCountOrderByAggregateInput
    _max?: OrganizerMemberMaxOrderByAggregateInput
    _min?: OrganizerMemberMinOrderByAggregateInput
  }

  export type OrganizerMemberScalarWhereWithAggregatesInput = {
    AND?: OrganizerMemberScalarWhereWithAggregatesInput | OrganizerMemberScalarWhereWithAggregatesInput[]
    OR?: OrganizerMemberScalarWhereWithAggregatesInput[]
    NOT?: OrganizerMemberScalarWhereWithAggregatesInput | OrganizerMemberScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OrganizerMember"> | string
    organizerId?: StringWithAggregatesFilter<"OrganizerMember"> | string
    userId?: StringWithAggregatesFilter<"OrganizerMember"> | string
    role?: StringWithAggregatesFilter<"OrganizerMember"> | string
    createdAt?: DateTimeWithAggregatesFilter<"OrganizerMember"> | Date | string
  }

  export type PayoutRecordWhereInput = {
    AND?: PayoutRecordWhereInput | PayoutRecordWhereInput[]
    OR?: PayoutRecordWhereInput[]
    NOT?: PayoutRecordWhereInput | PayoutRecordWhereInput[]
    id?: StringFilter<"PayoutRecord"> | string
    organizerId?: StringFilter<"PayoutRecord"> | string
    amount?: FloatFilter<"PayoutRecord"> | number
    status?: StringFilter<"PayoutRecord"> | string
    referenceId?: StringNullableFilter<"PayoutRecord"> | string | null
    createdAt?: DateTimeFilter<"PayoutRecord"> | Date | string
    organizer?: XOR<OrganizerProfileRelationFilter, OrganizerProfileWhereInput>
  }

  export type PayoutRecordOrderByWithRelationInput = {
    id?: SortOrder
    organizerId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    referenceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    organizer?: OrganizerProfileOrderByWithRelationInput
  }

  export type PayoutRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PayoutRecordWhereInput | PayoutRecordWhereInput[]
    OR?: PayoutRecordWhereInput[]
    NOT?: PayoutRecordWhereInput | PayoutRecordWhereInput[]
    organizerId?: StringFilter<"PayoutRecord"> | string
    amount?: FloatFilter<"PayoutRecord"> | number
    status?: StringFilter<"PayoutRecord"> | string
    referenceId?: StringNullableFilter<"PayoutRecord"> | string | null
    createdAt?: DateTimeFilter<"PayoutRecord"> | Date | string
    organizer?: XOR<OrganizerProfileRelationFilter, OrganizerProfileWhereInput>
  }, "id">

  export type PayoutRecordOrderByWithAggregationInput = {
    id?: SortOrder
    organizerId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    referenceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PayoutRecordCountOrderByAggregateInput
    _avg?: PayoutRecordAvgOrderByAggregateInput
    _max?: PayoutRecordMaxOrderByAggregateInput
    _min?: PayoutRecordMinOrderByAggregateInput
    _sum?: PayoutRecordSumOrderByAggregateInput
  }

  export type PayoutRecordScalarWhereWithAggregatesInput = {
    AND?: PayoutRecordScalarWhereWithAggregatesInput | PayoutRecordScalarWhereWithAggregatesInput[]
    OR?: PayoutRecordScalarWhereWithAggregatesInput[]
    NOT?: PayoutRecordScalarWhereWithAggregatesInput | PayoutRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PayoutRecord"> | string
    organizerId?: StringWithAggregatesFilter<"PayoutRecord"> | string
    amount?: FloatWithAggregatesFilter<"PayoutRecord"> | number
    status?: StringWithAggregatesFilter<"PayoutRecord"> | string
    referenceId?: StringNullableWithAggregatesFilter<"PayoutRecord"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PayoutRecord"> | Date | string
  }

  export type OrganizerProfileCreateInput = {
    id?: string
    ownerId: string
    name: string
    slug: string
    description?: string | null
    logoUrl?: string | null
    bannerUrl?: string | null
    website?: string | null
    supportEmail?: string | null
    supportPhone?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizerMemberCreateNestedManyWithoutOrganizerInput
    payouts?: PayoutRecordCreateNestedManyWithoutOrganizerInput
  }

  export type OrganizerProfileUncheckedCreateInput = {
    id?: string
    ownerId: string
    name: string
    slug: string
    description?: string | null
    logoUrl?: string | null
    bannerUrl?: string | null
    website?: string | null
    supportEmail?: string | null
    supportPhone?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizerMemberUncheckedCreateNestedManyWithoutOrganizerInput
    payouts?: PayoutRecordUncheckedCreateNestedManyWithoutOrganizerInput
  }

  export type OrganizerProfileUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    website?: NullableStringFieldUpdateOperationsInput | string | null
    supportEmail?: NullableStringFieldUpdateOperationsInput | string | null
    supportPhone?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizerMemberUpdateManyWithoutOrganizerNestedInput
    payouts?: PayoutRecordUpdateManyWithoutOrganizerNestedInput
  }

  export type OrganizerProfileUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    website?: NullableStringFieldUpdateOperationsInput | string | null
    supportEmail?: NullableStringFieldUpdateOperationsInput | string | null
    supportPhone?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizerMemberUncheckedUpdateManyWithoutOrganizerNestedInput
    payouts?: PayoutRecordUncheckedUpdateManyWithoutOrganizerNestedInput
  }

  export type OrganizerProfileCreateManyInput = {
    id?: string
    ownerId: string
    name: string
    slug: string
    description?: string | null
    logoUrl?: string | null
    bannerUrl?: string | null
    website?: string | null
    supportEmail?: string | null
    supportPhone?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrganizerProfileUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    website?: NullableStringFieldUpdateOperationsInput | string | null
    supportEmail?: NullableStringFieldUpdateOperationsInput | string | null
    supportPhone?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizerProfileUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    website?: NullableStringFieldUpdateOperationsInput | string | null
    supportEmail?: NullableStringFieldUpdateOperationsInput | string | null
    supportPhone?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizerMemberCreateInput = {
    id?: string
    userId: string
    role?: string
    createdAt?: Date | string
    organizer: OrganizerProfileCreateNestedOneWithoutMembersInput
  }

  export type OrganizerMemberUncheckedCreateInput = {
    id?: string
    organizerId: string
    userId: string
    role?: string
    createdAt?: Date | string
  }

  export type OrganizerMemberUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organizer?: OrganizerProfileUpdateOneRequiredWithoutMembersNestedInput
  }

  export type OrganizerMemberUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizerId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizerMemberCreateManyInput = {
    id?: string
    organizerId: string
    userId: string
    role?: string
    createdAt?: Date | string
  }

  export type OrganizerMemberUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizerMemberUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizerId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordCreateInput = {
    id?: string
    amount: number
    status?: string
    referenceId?: string | null
    createdAt?: Date | string
    organizer: OrganizerProfileCreateNestedOneWithoutPayoutsInput
  }

  export type PayoutRecordUncheckedCreateInput = {
    id?: string
    organizerId: string
    amount: number
    status?: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type PayoutRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    organizer?: OrganizerProfileUpdateOneRequiredWithoutPayoutsNestedInput
  }

  export type PayoutRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizerId?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordCreateManyInput = {
    id?: string
    organizerId: string
    amount: number
    status?: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type PayoutRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    organizerId?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type OrganizerMemberListRelationFilter = {
    every?: OrganizerMemberWhereInput
    some?: OrganizerMemberWhereInput
    none?: OrganizerMemberWhereInput
  }

  export type PayoutRecordListRelationFilter = {
    every?: PayoutRecordWhereInput
    some?: PayoutRecordWhereInput
    none?: PayoutRecordWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OrganizerMemberOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PayoutRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrganizerProfileCountOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    logoUrl?: SortOrder
    bannerUrl?: SortOrder
    website?: SortOrder
    supportEmail?: SortOrder
    supportPhone?: SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrganizerProfileMaxOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    logoUrl?: SortOrder
    bannerUrl?: SortOrder
    website?: SortOrder
    supportEmail?: SortOrder
    supportPhone?: SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrganizerProfileMinOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    logoUrl?: SortOrder
    bannerUrl?: SortOrder
    website?: SortOrder
    supportEmail?: SortOrder
    supportPhone?: SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type OrganizerProfileRelationFilter = {
    is?: OrganizerProfileWhereInput
    isNot?: OrganizerProfileWhereInput
  }

  export type OrganizerMemberOrganizerIdUserIdCompoundUniqueInput = {
    organizerId: string
    userId: string
  }

  export type OrganizerMemberCountOrderByAggregateInput = {
    id?: SortOrder
    organizerId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type OrganizerMemberMaxOrderByAggregateInput = {
    id?: SortOrder
    organizerId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type OrganizerMemberMinOrderByAggregateInput = {
    id?: SortOrder
    organizerId?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type PayoutRecordCountOrderByAggregateInput = {
    id?: SortOrder
    organizerId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type PayoutRecordAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type PayoutRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    organizerId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type PayoutRecordMinOrderByAggregateInput = {
    id?: SortOrder
    organizerId?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    referenceId?: SortOrder
    createdAt?: SortOrder
  }

  export type PayoutRecordSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type OrganizerMemberCreateNestedManyWithoutOrganizerInput = {
    create?: XOR<OrganizerMemberCreateWithoutOrganizerInput, OrganizerMemberUncheckedCreateWithoutOrganizerInput> | OrganizerMemberCreateWithoutOrganizerInput[] | OrganizerMemberUncheckedCreateWithoutOrganizerInput[]
    connectOrCreate?: OrganizerMemberCreateOrConnectWithoutOrganizerInput | OrganizerMemberCreateOrConnectWithoutOrganizerInput[]
    createMany?: OrganizerMemberCreateManyOrganizerInputEnvelope
    connect?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
  }

  export type PayoutRecordCreateNestedManyWithoutOrganizerInput = {
    create?: XOR<PayoutRecordCreateWithoutOrganizerInput, PayoutRecordUncheckedCreateWithoutOrganizerInput> | PayoutRecordCreateWithoutOrganizerInput[] | PayoutRecordUncheckedCreateWithoutOrganizerInput[]
    connectOrCreate?: PayoutRecordCreateOrConnectWithoutOrganizerInput | PayoutRecordCreateOrConnectWithoutOrganizerInput[]
    createMany?: PayoutRecordCreateManyOrganizerInputEnvelope
    connect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
  }

  export type OrganizerMemberUncheckedCreateNestedManyWithoutOrganizerInput = {
    create?: XOR<OrganizerMemberCreateWithoutOrganizerInput, OrganizerMemberUncheckedCreateWithoutOrganizerInput> | OrganizerMemberCreateWithoutOrganizerInput[] | OrganizerMemberUncheckedCreateWithoutOrganizerInput[]
    connectOrCreate?: OrganizerMemberCreateOrConnectWithoutOrganizerInput | OrganizerMemberCreateOrConnectWithoutOrganizerInput[]
    createMany?: OrganizerMemberCreateManyOrganizerInputEnvelope
    connect?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
  }

  export type PayoutRecordUncheckedCreateNestedManyWithoutOrganizerInput = {
    create?: XOR<PayoutRecordCreateWithoutOrganizerInput, PayoutRecordUncheckedCreateWithoutOrganizerInput> | PayoutRecordCreateWithoutOrganizerInput[] | PayoutRecordUncheckedCreateWithoutOrganizerInput[]
    connectOrCreate?: PayoutRecordCreateOrConnectWithoutOrganizerInput | PayoutRecordCreateOrConnectWithoutOrganizerInput[]
    createMany?: PayoutRecordCreateManyOrganizerInputEnvelope
    connect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type OrganizerMemberUpdateManyWithoutOrganizerNestedInput = {
    create?: XOR<OrganizerMemberCreateWithoutOrganizerInput, OrganizerMemberUncheckedCreateWithoutOrganizerInput> | OrganizerMemberCreateWithoutOrganizerInput[] | OrganizerMemberUncheckedCreateWithoutOrganizerInput[]
    connectOrCreate?: OrganizerMemberCreateOrConnectWithoutOrganizerInput | OrganizerMemberCreateOrConnectWithoutOrganizerInput[]
    upsert?: OrganizerMemberUpsertWithWhereUniqueWithoutOrganizerInput | OrganizerMemberUpsertWithWhereUniqueWithoutOrganizerInput[]
    createMany?: OrganizerMemberCreateManyOrganizerInputEnvelope
    set?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
    disconnect?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
    delete?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
    connect?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
    update?: OrganizerMemberUpdateWithWhereUniqueWithoutOrganizerInput | OrganizerMemberUpdateWithWhereUniqueWithoutOrganizerInput[]
    updateMany?: OrganizerMemberUpdateManyWithWhereWithoutOrganizerInput | OrganizerMemberUpdateManyWithWhereWithoutOrganizerInput[]
    deleteMany?: OrganizerMemberScalarWhereInput | OrganizerMemberScalarWhereInput[]
  }

  export type PayoutRecordUpdateManyWithoutOrganizerNestedInput = {
    create?: XOR<PayoutRecordCreateWithoutOrganizerInput, PayoutRecordUncheckedCreateWithoutOrganizerInput> | PayoutRecordCreateWithoutOrganizerInput[] | PayoutRecordUncheckedCreateWithoutOrganizerInput[]
    connectOrCreate?: PayoutRecordCreateOrConnectWithoutOrganizerInput | PayoutRecordCreateOrConnectWithoutOrganizerInput[]
    upsert?: PayoutRecordUpsertWithWhereUniqueWithoutOrganizerInput | PayoutRecordUpsertWithWhereUniqueWithoutOrganizerInput[]
    createMany?: PayoutRecordCreateManyOrganizerInputEnvelope
    set?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    disconnect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    delete?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    connect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    update?: PayoutRecordUpdateWithWhereUniqueWithoutOrganizerInput | PayoutRecordUpdateWithWhereUniqueWithoutOrganizerInput[]
    updateMany?: PayoutRecordUpdateManyWithWhereWithoutOrganizerInput | PayoutRecordUpdateManyWithWhereWithoutOrganizerInput[]
    deleteMany?: PayoutRecordScalarWhereInput | PayoutRecordScalarWhereInput[]
  }

  export type OrganizerMemberUncheckedUpdateManyWithoutOrganizerNestedInput = {
    create?: XOR<OrganizerMemberCreateWithoutOrganizerInput, OrganizerMemberUncheckedCreateWithoutOrganizerInput> | OrganizerMemberCreateWithoutOrganizerInput[] | OrganizerMemberUncheckedCreateWithoutOrganizerInput[]
    connectOrCreate?: OrganizerMemberCreateOrConnectWithoutOrganizerInput | OrganizerMemberCreateOrConnectWithoutOrganizerInput[]
    upsert?: OrganizerMemberUpsertWithWhereUniqueWithoutOrganizerInput | OrganizerMemberUpsertWithWhereUniqueWithoutOrganizerInput[]
    createMany?: OrganizerMemberCreateManyOrganizerInputEnvelope
    set?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
    disconnect?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
    delete?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
    connect?: OrganizerMemberWhereUniqueInput | OrganizerMemberWhereUniqueInput[]
    update?: OrganizerMemberUpdateWithWhereUniqueWithoutOrganizerInput | OrganizerMemberUpdateWithWhereUniqueWithoutOrganizerInput[]
    updateMany?: OrganizerMemberUpdateManyWithWhereWithoutOrganizerInput | OrganizerMemberUpdateManyWithWhereWithoutOrganizerInput[]
    deleteMany?: OrganizerMemberScalarWhereInput | OrganizerMemberScalarWhereInput[]
  }

  export type PayoutRecordUncheckedUpdateManyWithoutOrganizerNestedInput = {
    create?: XOR<PayoutRecordCreateWithoutOrganizerInput, PayoutRecordUncheckedCreateWithoutOrganizerInput> | PayoutRecordCreateWithoutOrganizerInput[] | PayoutRecordUncheckedCreateWithoutOrganizerInput[]
    connectOrCreate?: PayoutRecordCreateOrConnectWithoutOrganizerInput | PayoutRecordCreateOrConnectWithoutOrganizerInput[]
    upsert?: PayoutRecordUpsertWithWhereUniqueWithoutOrganizerInput | PayoutRecordUpsertWithWhereUniqueWithoutOrganizerInput[]
    createMany?: PayoutRecordCreateManyOrganizerInputEnvelope
    set?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    disconnect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    delete?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    connect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    update?: PayoutRecordUpdateWithWhereUniqueWithoutOrganizerInput | PayoutRecordUpdateWithWhereUniqueWithoutOrganizerInput[]
    updateMany?: PayoutRecordUpdateManyWithWhereWithoutOrganizerInput | PayoutRecordUpdateManyWithWhereWithoutOrganizerInput[]
    deleteMany?: PayoutRecordScalarWhereInput | PayoutRecordScalarWhereInput[]
  }

  export type OrganizerProfileCreateNestedOneWithoutMembersInput = {
    create?: XOR<OrganizerProfileCreateWithoutMembersInput, OrganizerProfileUncheckedCreateWithoutMembersInput>
    connectOrCreate?: OrganizerProfileCreateOrConnectWithoutMembersInput
    connect?: OrganizerProfileWhereUniqueInput
  }

  export type OrganizerProfileUpdateOneRequiredWithoutMembersNestedInput = {
    create?: XOR<OrganizerProfileCreateWithoutMembersInput, OrganizerProfileUncheckedCreateWithoutMembersInput>
    connectOrCreate?: OrganizerProfileCreateOrConnectWithoutMembersInput
    upsert?: OrganizerProfileUpsertWithoutMembersInput
    connect?: OrganizerProfileWhereUniqueInput
    update?: XOR<XOR<OrganizerProfileUpdateToOneWithWhereWithoutMembersInput, OrganizerProfileUpdateWithoutMembersInput>, OrganizerProfileUncheckedUpdateWithoutMembersInput>
  }

  export type OrganizerProfileCreateNestedOneWithoutPayoutsInput = {
    create?: XOR<OrganizerProfileCreateWithoutPayoutsInput, OrganizerProfileUncheckedCreateWithoutPayoutsInput>
    connectOrCreate?: OrganizerProfileCreateOrConnectWithoutPayoutsInput
    connect?: OrganizerProfileWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type OrganizerProfileUpdateOneRequiredWithoutPayoutsNestedInput = {
    create?: XOR<OrganizerProfileCreateWithoutPayoutsInput, OrganizerProfileUncheckedCreateWithoutPayoutsInput>
    connectOrCreate?: OrganizerProfileCreateOrConnectWithoutPayoutsInput
    upsert?: OrganizerProfileUpsertWithoutPayoutsInput
    connect?: OrganizerProfileWhereUniqueInput
    update?: XOR<XOR<OrganizerProfileUpdateToOneWithWhereWithoutPayoutsInput, OrganizerProfileUpdateWithoutPayoutsInput>, OrganizerProfileUncheckedUpdateWithoutPayoutsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type OrganizerMemberCreateWithoutOrganizerInput = {
    id?: string
    userId: string
    role?: string
    createdAt?: Date | string
  }

  export type OrganizerMemberUncheckedCreateWithoutOrganizerInput = {
    id?: string
    userId: string
    role?: string
    createdAt?: Date | string
  }

  export type OrganizerMemberCreateOrConnectWithoutOrganizerInput = {
    where: OrganizerMemberWhereUniqueInput
    create: XOR<OrganizerMemberCreateWithoutOrganizerInput, OrganizerMemberUncheckedCreateWithoutOrganizerInput>
  }

  export type OrganizerMemberCreateManyOrganizerInputEnvelope = {
    data: OrganizerMemberCreateManyOrganizerInput | OrganizerMemberCreateManyOrganizerInput[]
    skipDuplicates?: boolean
  }

  export type PayoutRecordCreateWithoutOrganizerInput = {
    id?: string
    amount: number
    status?: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type PayoutRecordUncheckedCreateWithoutOrganizerInput = {
    id?: string
    amount: number
    status?: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type PayoutRecordCreateOrConnectWithoutOrganizerInput = {
    where: PayoutRecordWhereUniqueInput
    create: XOR<PayoutRecordCreateWithoutOrganizerInput, PayoutRecordUncheckedCreateWithoutOrganizerInput>
  }

  export type PayoutRecordCreateManyOrganizerInputEnvelope = {
    data: PayoutRecordCreateManyOrganizerInput | PayoutRecordCreateManyOrganizerInput[]
    skipDuplicates?: boolean
  }

  export type OrganizerMemberUpsertWithWhereUniqueWithoutOrganizerInput = {
    where: OrganizerMemberWhereUniqueInput
    update: XOR<OrganizerMemberUpdateWithoutOrganizerInput, OrganizerMemberUncheckedUpdateWithoutOrganizerInput>
    create: XOR<OrganizerMemberCreateWithoutOrganizerInput, OrganizerMemberUncheckedCreateWithoutOrganizerInput>
  }

  export type OrganizerMemberUpdateWithWhereUniqueWithoutOrganizerInput = {
    where: OrganizerMemberWhereUniqueInput
    data: XOR<OrganizerMemberUpdateWithoutOrganizerInput, OrganizerMemberUncheckedUpdateWithoutOrganizerInput>
  }

  export type OrganizerMemberUpdateManyWithWhereWithoutOrganizerInput = {
    where: OrganizerMemberScalarWhereInput
    data: XOR<OrganizerMemberUpdateManyMutationInput, OrganizerMemberUncheckedUpdateManyWithoutOrganizerInput>
  }

  export type OrganizerMemberScalarWhereInput = {
    AND?: OrganizerMemberScalarWhereInput | OrganizerMemberScalarWhereInput[]
    OR?: OrganizerMemberScalarWhereInput[]
    NOT?: OrganizerMemberScalarWhereInput | OrganizerMemberScalarWhereInput[]
    id?: StringFilter<"OrganizerMember"> | string
    organizerId?: StringFilter<"OrganizerMember"> | string
    userId?: StringFilter<"OrganizerMember"> | string
    role?: StringFilter<"OrganizerMember"> | string
    createdAt?: DateTimeFilter<"OrganizerMember"> | Date | string
  }

  export type PayoutRecordUpsertWithWhereUniqueWithoutOrganizerInput = {
    where: PayoutRecordWhereUniqueInput
    update: XOR<PayoutRecordUpdateWithoutOrganizerInput, PayoutRecordUncheckedUpdateWithoutOrganizerInput>
    create: XOR<PayoutRecordCreateWithoutOrganizerInput, PayoutRecordUncheckedCreateWithoutOrganizerInput>
  }

  export type PayoutRecordUpdateWithWhereUniqueWithoutOrganizerInput = {
    where: PayoutRecordWhereUniqueInput
    data: XOR<PayoutRecordUpdateWithoutOrganizerInput, PayoutRecordUncheckedUpdateWithoutOrganizerInput>
  }

  export type PayoutRecordUpdateManyWithWhereWithoutOrganizerInput = {
    where: PayoutRecordScalarWhereInput
    data: XOR<PayoutRecordUpdateManyMutationInput, PayoutRecordUncheckedUpdateManyWithoutOrganizerInput>
  }

  export type PayoutRecordScalarWhereInput = {
    AND?: PayoutRecordScalarWhereInput | PayoutRecordScalarWhereInput[]
    OR?: PayoutRecordScalarWhereInput[]
    NOT?: PayoutRecordScalarWhereInput | PayoutRecordScalarWhereInput[]
    id?: StringFilter<"PayoutRecord"> | string
    organizerId?: StringFilter<"PayoutRecord"> | string
    amount?: FloatFilter<"PayoutRecord"> | number
    status?: StringFilter<"PayoutRecord"> | string
    referenceId?: StringNullableFilter<"PayoutRecord"> | string | null
    createdAt?: DateTimeFilter<"PayoutRecord"> | Date | string
  }

  export type OrganizerProfileCreateWithoutMembersInput = {
    id?: string
    ownerId: string
    name: string
    slug: string
    description?: string | null
    logoUrl?: string | null
    bannerUrl?: string | null
    website?: string | null
    supportEmail?: string | null
    supportPhone?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    payouts?: PayoutRecordCreateNestedManyWithoutOrganizerInput
  }

  export type OrganizerProfileUncheckedCreateWithoutMembersInput = {
    id?: string
    ownerId: string
    name: string
    slug: string
    description?: string | null
    logoUrl?: string | null
    bannerUrl?: string | null
    website?: string | null
    supportEmail?: string | null
    supportPhone?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    payouts?: PayoutRecordUncheckedCreateNestedManyWithoutOrganizerInput
  }

  export type OrganizerProfileCreateOrConnectWithoutMembersInput = {
    where: OrganizerProfileWhereUniqueInput
    create: XOR<OrganizerProfileCreateWithoutMembersInput, OrganizerProfileUncheckedCreateWithoutMembersInput>
  }

  export type OrganizerProfileUpsertWithoutMembersInput = {
    update: XOR<OrganizerProfileUpdateWithoutMembersInput, OrganizerProfileUncheckedUpdateWithoutMembersInput>
    create: XOR<OrganizerProfileCreateWithoutMembersInput, OrganizerProfileUncheckedCreateWithoutMembersInput>
    where?: OrganizerProfileWhereInput
  }

  export type OrganizerProfileUpdateToOneWithWhereWithoutMembersInput = {
    where?: OrganizerProfileWhereInput
    data: XOR<OrganizerProfileUpdateWithoutMembersInput, OrganizerProfileUncheckedUpdateWithoutMembersInput>
  }

  export type OrganizerProfileUpdateWithoutMembersInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    website?: NullableStringFieldUpdateOperationsInput | string | null
    supportEmail?: NullableStringFieldUpdateOperationsInput | string | null
    supportPhone?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payouts?: PayoutRecordUpdateManyWithoutOrganizerNestedInput
  }

  export type OrganizerProfileUncheckedUpdateWithoutMembersInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    website?: NullableStringFieldUpdateOperationsInput | string | null
    supportEmail?: NullableStringFieldUpdateOperationsInput | string | null
    supportPhone?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payouts?: PayoutRecordUncheckedUpdateManyWithoutOrganizerNestedInput
  }

  export type OrganizerProfileCreateWithoutPayoutsInput = {
    id?: string
    ownerId: string
    name: string
    slug: string
    description?: string | null
    logoUrl?: string | null
    bannerUrl?: string | null
    website?: string | null
    supportEmail?: string | null
    supportPhone?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizerMemberCreateNestedManyWithoutOrganizerInput
  }

  export type OrganizerProfileUncheckedCreateWithoutPayoutsInput = {
    id?: string
    ownerId: string
    name: string
    slug: string
    description?: string | null
    logoUrl?: string | null
    bannerUrl?: string | null
    website?: string | null
    supportEmail?: string | null
    supportPhone?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    members?: OrganizerMemberUncheckedCreateNestedManyWithoutOrganizerInput
  }

  export type OrganizerProfileCreateOrConnectWithoutPayoutsInput = {
    where: OrganizerProfileWhereUniqueInput
    create: XOR<OrganizerProfileCreateWithoutPayoutsInput, OrganizerProfileUncheckedCreateWithoutPayoutsInput>
  }

  export type OrganizerProfileUpsertWithoutPayoutsInput = {
    update: XOR<OrganizerProfileUpdateWithoutPayoutsInput, OrganizerProfileUncheckedUpdateWithoutPayoutsInput>
    create: XOR<OrganizerProfileCreateWithoutPayoutsInput, OrganizerProfileUncheckedCreateWithoutPayoutsInput>
    where?: OrganizerProfileWhereInput
  }

  export type OrganizerProfileUpdateToOneWithWhereWithoutPayoutsInput = {
    where?: OrganizerProfileWhereInput
    data: XOR<OrganizerProfileUpdateWithoutPayoutsInput, OrganizerProfileUncheckedUpdateWithoutPayoutsInput>
  }

  export type OrganizerProfileUpdateWithoutPayoutsInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    website?: NullableStringFieldUpdateOperationsInput | string | null
    supportEmail?: NullableStringFieldUpdateOperationsInput | string | null
    supportPhone?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizerMemberUpdateManyWithoutOrganizerNestedInput
  }

  export type OrganizerProfileUncheckedUpdateWithoutPayoutsInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    website?: NullableStringFieldUpdateOperationsInput | string | null
    supportEmail?: NullableStringFieldUpdateOperationsInput | string | null
    supportPhone?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    members?: OrganizerMemberUncheckedUpdateManyWithoutOrganizerNestedInput
  }

  export type OrganizerMemberCreateManyOrganizerInput = {
    id?: string
    userId: string
    role?: string
    createdAt?: Date | string
  }

  export type PayoutRecordCreateManyOrganizerInput = {
    id?: string
    amount: number
    status?: string
    referenceId?: string | null
    createdAt?: Date | string
  }

  export type OrganizerMemberUpdateWithoutOrganizerInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizerMemberUncheckedUpdateWithoutOrganizerInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrganizerMemberUncheckedUpdateManyWithoutOrganizerInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordUpdateWithoutOrganizerInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordUncheckedUpdateWithoutOrganizerInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordUncheckedUpdateManyWithoutOrganizerInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    referenceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use OrganizerProfileCountOutputTypeDefaultArgs instead
     */
    export type OrganizerProfileCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OrganizerProfileCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OrganizerProfileDefaultArgs instead
     */
    export type OrganizerProfileArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OrganizerProfileDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OrganizerMemberDefaultArgs instead
     */
    export type OrganizerMemberArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OrganizerMemberDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PayoutRecordDefaultArgs instead
     */
    export type PayoutRecordArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PayoutRecordDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}