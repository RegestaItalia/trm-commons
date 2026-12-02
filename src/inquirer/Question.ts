import { ValueHelp } from "../valueHelp";
import { QuestionUi } from "./QuestionUi";

/**
 * Context of a {@link Question}: what the answer applies to (e.g. the objects a confirmation deletes).
 *
 * UI clients show it with the question, in a scrollable box. The CLI and non interactive inquirers ignore it:
 * log the same content before prompting, so the CLI shows it.
 */
export type QuestionDetails = {
    /**
     * what the content is, e.g. `9 objects will be deleted`
     */
    title?: string,
    /**
     * text, one item per line
     */
    text?: string,
    /**
     * table rows: each row has a value per {@link QuestionDetails.table.header} column
     */
    table?: {
        header: string[],
        data: string[][]
    }
};

/**
 * A question to ask with {@link IInquirer.prompt}.
 */
export type Question = {
    /**
     * prompt type
     *
     * `list` is deprecated: it is handled as `search`, filtering {@link Question.choices}
     *
     * `changelog` is rendered by UI clients only: other inquirers skip it, without an answer
     */
    type: 'confirm' | 'input' | 'list' | 'editor' | 'password' | 'select' | 'search' | 'changelog',
    /**
     * text shown to the user
     */
    message: any,
    /**
     * key of the answer in the returned object
     */
    name: any,
    /**
     * default answer
     */
    default?: any,
    /**
     * validation function: return `true` if the value is valid, otherwise an error message
     */
    validate?: any,
    /**
     * choices for `list`, `select` and `search` questions (`{ name?, value }` objects)
     */
    choices?: any[],
    /**
     * `boolean`, or function receiving the answers given so far, telling whether the question should be asked
     */
    when?: any,
    /**
     * number of choices displayed at once
     */
    pageSize?: number,
    expanded?: boolean,
    postfix?: string,
    /**
     * `select` only: allow filtering choices by typing
     */
    filter?: boolean,
    /**
     * `select` only: an answer is mandatory
     */
    required?: boolean,
    /**
     * `search` only: returns the choices matching the text typed by the user
     */
    source?: (term: string | void) => Promise<any[]>,
    /**
     * widget rendered by UI clients: set it only when {@link Inquirer.isUi} is `true`
     */
    ui?: QuestionUi,
    /**
     * `input` only: list of suggested values, used by UI clients
     */
    valueHelp?: ValueHelp,
    /**
     * context of the question, shown by UI clients only (see {@link QuestionDetails})
     */
    details?: QuestionDetails
}
