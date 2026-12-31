import { graphql } from '../gql/index.ts'

export const ME = graphql(`
  query Me {
    me {
      id
      name
      email
    }
  }
`)

export const SIGN_UP = graphql(`
  mutation SignUp($input: SignUpInput!) {
    signUp(input: $input) {
      token
    }
  }
`)

export const SIGN_IN = graphql(`
  mutation SignIn($input: SignInInput!) {
    signIn(input: $input) {
      token
    }
  }
`)

export const UPDATE_PROFILE = graphql(`
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      id
      name
    }
  }
`)

export const CATEGORIES = graphql(`
  query Categories {
    categories {
      id
      title
      description
      icon
      color
      transactionCount
      totalInCents
    }
  }
`)

export const CREATE_CATEGORY = graphql(`
  mutation CreateCategory($input: CategoryInput!) {
    createCategory(input: $input) {
      id
    }
  }
`)

export const UPDATE_CATEGORY = graphql(`
  mutation UpdateCategory($id: ID!, $input: CategoryInput!) {
    updateCategory(id: $id, input: $input) {
      id
      title
      description
      icon
      color
    }
  }
`)

export const DELETE_CATEGORY = graphql(`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id)
  }
`)

export const TRANSACTIONS = graphql(`
  query Transactions($filter: TransactionFilter, $page: Int!, $pageSize: Int!) {
    transactions(filter: $filter, page: $page, pageSize: $pageSize) {
      total
      items {
        id
        description
        type
        amountInCents
        date
        category {
          id
          title
          icon
          color
        }
      }
    }
  }
`)

export const TRANSACTION_MONTHS = graphql(`
  query TransactionMonths {
    transactionMonths
  }
`)

export const TRANSACTION_COUNT = graphql(`
  query TransactionCount {
    transactions(pageSize: 1) {
      total
    }
  }
`)

export const SUMMARY = graphql(`
  query Summary($month: String!) {
    summary(month: $month) {
      balanceInCents
      incomeInCents
      expenseInCents
    }
  }
`)

export const CREATE_TRANSACTION = graphql(`
  mutation CreateTransaction($input: TransactionInput!) {
    createTransaction(input: $input) {
      id
    }
  }
`)

export const UPDATE_TRANSACTION = graphql(`
  mutation UpdateTransaction($id: ID!, $input: TransactionInput!) {
    updateTransaction(id: $id, input: $input) {
      id
    }
  }
`)

export const DELETE_TRANSACTION = graphql(`
  mutation DeleteTransaction($id: ID!) {
    deleteTransaction(id: $id)
  }
`)
