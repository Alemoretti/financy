/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query Me {\n    me {\n      id\n      name\n      email\n    }\n  }\n": typeof types.MeDocument,
    "\n  mutation SignUp($input: SignUpInput!) {\n    signUp(input: $input) {\n      token\n    }\n  }\n": typeof types.SignUpDocument,
    "\n  mutation SignIn($input: SignInInput!) {\n    signIn(input: $input) {\n      token\n    }\n  }\n": typeof types.SignInDocument,
    "\n  mutation UpdateProfile($input: UpdateProfileInput!) {\n    updateProfile(input: $input) {\n      id\n      name\n    }\n  }\n": typeof types.UpdateProfileDocument,
    "\n  query Categories {\n    categories {\n      id\n      title\n      description\n      icon\n      color\n      transactionCount\n      totalInCents\n    }\n  }\n": typeof types.CategoriesDocument,
    "\n  mutation CreateCategory($input: CategoryInput!) {\n    createCategory(input: $input) {\n      id\n    }\n  }\n": typeof types.CreateCategoryDocument,
    "\n  mutation UpdateCategory($id: ID!, $input: CategoryInput!) {\n    updateCategory(id: $id, input: $input) {\n      id\n      title\n      description\n      icon\n      color\n    }\n  }\n": typeof types.UpdateCategoryDocument,
    "\n  mutation DeleteCategory($id: ID!) {\n    deleteCategory(id: $id)\n  }\n": typeof types.DeleteCategoryDocument,
    "\n  query Transactions($filter: TransactionFilter, $page: Int!, $pageSize: Int!) {\n    transactions(filter: $filter, page: $page, pageSize: $pageSize) {\n      total\n      items {\n        id\n        description\n        type\n        amountInCents\n        date\n        category {\n          id\n          title\n          icon\n          color\n        }\n      }\n    }\n  }\n": typeof types.TransactionsDocument,
    "\n  query TransactionMonths {\n    transactionMonths\n  }\n": typeof types.TransactionMonthsDocument,
    "\n  query TransactionCount {\n    transactions(pageSize: 1) {\n      total\n    }\n  }\n": typeof types.TransactionCountDocument,
    "\n  query Summary($month: String!) {\n    summary(month: $month) {\n      balanceInCents\n      incomeInCents\n      expenseInCents\n    }\n  }\n": typeof types.SummaryDocument,
    "\n  mutation CreateTransaction($input: TransactionInput!) {\n    createTransaction(input: $input) {\n      id\n    }\n  }\n": typeof types.CreateTransactionDocument,
    "\n  mutation UpdateTransaction($id: ID!, $input: TransactionInput!) {\n    updateTransaction(id: $id, input: $input) {\n      id\n    }\n  }\n": typeof types.UpdateTransactionDocument,
    "\n  mutation DeleteTransaction($id: ID!) {\n    deleteTransaction(id: $id)\n  }\n": typeof types.DeleteTransactionDocument,
};
const documents: Documents = {
    "\n  query Me {\n    me {\n      id\n      name\n      email\n    }\n  }\n": types.MeDocument,
    "\n  mutation SignUp($input: SignUpInput!) {\n    signUp(input: $input) {\n      token\n    }\n  }\n": types.SignUpDocument,
    "\n  mutation SignIn($input: SignInInput!) {\n    signIn(input: $input) {\n      token\n    }\n  }\n": types.SignInDocument,
    "\n  mutation UpdateProfile($input: UpdateProfileInput!) {\n    updateProfile(input: $input) {\n      id\n      name\n    }\n  }\n": types.UpdateProfileDocument,
    "\n  query Categories {\n    categories {\n      id\n      title\n      description\n      icon\n      color\n      transactionCount\n      totalInCents\n    }\n  }\n": types.CategoriesDocument,
    "\n  mutation CreateCategory($input: CategoryInput!) {\n    createCategory(input: $input) {\n      id\n    }\n  }\n": types.CreateCategoryDocument,
    "\n  mutation UpdateCategory($id: ID!, $input: CategoryInput!) {\n    updateCategory(id: $id, input: $input) {\n      id\n      title\n      description\n      icon\n      color\n    }\n  }\n": types.UpdateCategoryDocument,
    "\n  mutation DeleteCategory($id: ID!) {\n    deleteCategory(id: $id)\n  }\n": types.DeleteCategoryDocument,
    "\n  query Transactions($filter: TransactionFilter, $page: Int!, $pageSize: Int!) {\n    transactions(filter: $filter, page: $page, pageSize: $pageSize) {\n      total\n      items {\n        id\n        description\n        type\n        amountInCents\n        date\n        category {\n          id\n          title\n          icon\n          color\n        }\n      }\n    }\n  }\n": types.TransactionsDocument,
    "\n  query TransactionMonths {\n    transactionMonths\n  }\n": types.TransactionMonthsDocument,
    "\n  query TransactionCount {\n    transactions(pageSize: 1) {\n      total\n    }\n  }\n": types.TransactionCountDocument,
    "\n  query Summary($month: String!) {\n    summary(month: $month) {\n      balanceInCents\n      incomeInCents\n      expenseInCents\n    }\n  }\n": types.SummaryDocument,
    "\n  mutation CreateTransaction($input: TransactionInput!) {\n    createTransaction(input: $input) {\n      id\n    }\n  }\n": types.CreateTransactionDocument,
    "\n  mutation UpdateTransaction($id: ID!, $input: TransactionInput!) {\n    updateTransaction(id: $id, input: $input) {\n      id\n    }\n  }\n": types.UpdateTransactionDocument,
    "\n  mutation DeleteTransaction($id: ID!) {\n    deleteTransaction(id: $id)\n  }\n": types.DeleteTransactionDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Me {\n    me {\n      id\n      name\n      email\n    }\n  }\n"): (typeof documents)["\n  query Me {\n    me {\n      id\n      name\n      email\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SignUp($input: SignUpInput!) {\n    signUp(input: $input) {\n      token\n    }\n  }\n"): (typeof documents)["\n  mutation SignUp($input: SignUpInput!) {\n    signUp(input: $input) {\n      token\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SignIn($input: SignInInput!) {\n    signIn(input: $input) {\n      token\n    }\n  }\n"): (typeof documents)["\n  mutation SignIn($input: SignInInput!) {\n    signIn(input: $input) {\n      token\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateProfile($input: UpdateProfileInput!) {\n    updateProfile(input: $input) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateProfile($input: UpdateProfileInput!) {\n    updateProfile(input: $input) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Categories {\n    categories {\n      id\n      title\n      description\n      icon\n      color\n      transactionCount\n      totalInCents\n    }\n  }\n"): (typeof documents)["\n  query Categories {\n    categories {\n      id\n      title\n      description\n      icon\n      color\n      transactionCount\n      totalInCents\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateCategory($input: CategoryInput!) {\n    createCategory(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation CreateCategory($input: CategoryInput!) {\n    createCategory(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateCategory($id: ID!, $input: CategoryInput!) {\n    updateCategory(id: $id, input: $input) {\n      id\n      title\n      description\n      icon\n      color\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateCategory($id: ID!, $input: CategoryInput!) {\n    updateCategory(id: $id, input: $input) {\n      id\n      title\n      description\n      icon\n      color\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteCategory($id: ID!) {\n    deleteCategory(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteCategory($id: ID!) {\n    deleteCategory(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Transactions($filter: TransactionFilter, $page: Int!, $pageSize: Int!) {\n    transactions(filter: $filter, page: $page, pageSize: $pageSize) {\n      total\n      items {\n        id\n        description\n        type\n        amountInCents\n        date\n        category {\n          id\n          title\n          icon\n          color\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query Transactions($filter: TransactionFilter, $page: Int!, $pageSize: Int!) {\n    transactions(filter: $filter, page: $page, pageSize: $pageSize) {\n      total\n      items {\n        id\n        description\n        type\n        amountInCents\n        date\n        category {\n          id\n          title\n          icon\n          color\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query TransactionMonths {\n    transactionMonths\n  }\n"): (typeof documents)["\n  query TransactionMonths {\n    transactionMonths\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query TransactionCount {\n    transactions(pageSize: 1) {\n      total\n    }\n  }\n"): (typeof documents)["\n  query TransactionCount {\n    transactions(pageSize: 1) {\n      total\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Summary($month: String!) {\n    summary(month: $month) {\n      balanceInCents\n      incomeInCents\n      expenseInCents\n    }\n  }\n"): (typeof documents)["\n  query Summary($month: String!) {\n    summary(month: $month) {\n      balanceInCents\n      incomeInCents\n      expenseInCents\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateTransaction($input: TransactionInput!) {\n    createTransaction(input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation CreateTransaction($input: TransactionInput!) {\n    createTransaction(input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateTransaction($id: ID!, $input: TransactionInput!) {\n    updateTransaction(id: $id, input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateTransaction($id: ID!, $input: TransactionInput!) {\n    updateTransaction(id: $id, input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteTransaction($id: ID!) {\n    deleteTransaction(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteTransaction($id: ID!) {\n    deleteTransaction(id: $id)\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;