import { getStackTrace } from "get-stack-trace";

/**
 * Type of a log line, as written by {@link CliLogFileLogger}: always 4 characters.
 */
export type LogLineType = 'WAIT' | 'OK  ' | 'ERR ' | 'WARN' | 'INFO' | 'LOG ' | 'TABL' | 'REG ' | 'TREE';

/**
 * A message logged through {@link Logger}, passed to its listeners.
 */
export type LogLine = {
    type: LogLineType,
    /**
     * message, as written to the log file (tables, trees and registry messages are JSON)
     */
    text: string,
    /**
     * the message is flagged as debug: loggers not in debug mode don't print it
     */
    debug: boolean,
    timestamp: Date,
    /**
     * where the message was logged from, e.g. `[trm-core] install 120,15`, or an empty string
     */
    caller: string
};

/**
 * Finds where a message was logged from: the first stack frame outside the logger of trm-commons.
 * @returns `[module] function line,column`, or an empty string when it can't be determined
 */
export function getLogCaller(): string {
    try {
        const frames = getStackTrace();
        for (const frame of frames) {
            const fileName = frame.fileName || '';
            if (!fileName || /trm-commons[\\\/]+(?:dist|src)[\\\/]+logger[\\\/]/i.test(fileName)) {
                continue;
            }
            const moduleName = /(trm-[^\\\/]*)(?:\\{1,2}|\/{1,2})dist/i.exec(fileName);
            if (!moduleName) {
                return '';
            }
            return `[${moduleName[1]}] ${frame.functionName} ${frame.lineNumber},${frame.columnNumber}`;
        }
    } catch (e) {
        // no caller
    }
    return '';
}

/**
 * Formats a log line as {@link CliLogFileLogger} writes it: `TYPE <ISO timestamp> <caller>   <text>`.
 */
export function formatLogLine(line: Pick<LogLine, 'type' | 'text' | 'timestamp' | 'caller'>): string {
    return `${line.type} ${line.timestamp.toISOString()} ${line.caller}   ${line.text}`;
}
